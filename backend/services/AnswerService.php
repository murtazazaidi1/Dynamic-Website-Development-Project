<?php

const ANSWER_INSERTS = [
    'text' => 'INSERT INTO atext (atid, atval) VALUES (?, ?)',
    'integer' => 'INSERT INTO ainteger (aiid, aival, aisubseqnum) VALUES (?, ?, ?)',
    'decimal' => 'INSERT INTO adecimal (adid, adval) VALUES (?, ?)',
    'date' => 'INSERT INTO adate (aaid, aaval) VALUES (?, ?)'
];

function saveAnswers(
    PDO $db,
    int $uid,
    int $questionnaireId,
    array $answers
): void {
    assertQuestionnaireExists($db, $questionnaireId);

    $rows = buildAnswerRows(
        getFieldDefinitions($db, $questionnaireId),
        $answers
    );

    $db->beginTransaction();

try {
    $stmt = $db->prepare(
        "SELECT uid FROM user WHERE uid = :uid FOR UPDATE"
    );
    $stmt->execute(['uid' => $uid]);

    $iid = getInstanceId($db, $uid, $questionnaireId);

        if ($iid === null) {
            $db->prepare(
                "INSERT INTO qinstance (uid, qid, wip) VALUES (:uid, :qid, 0)"
            )->execute(['uid' => $uid, 'qid' => $questionnaireId]);

            $iid = (int) $db->lastInsertId();
        }

        deleteAnswers($db, $iid);

        foreach ($rows as $fid => $answerRows) {
            insertAnswer($db, $iid, $fid, $answerRows);
        }

        $db->commit();
    } catch (Throwable $e) {
        $db->rollBack();
        throw $e;
    }
}

function loadAnswers(PDO $db, int $uid, int $questionnaireId): array
{
    assertQuestionnaireExists($db, $questionnaireId);

    $iid = getInstanceId($db, $uid, $questionnaireId);

    if ($iid === null) {
        return [];
    }

    $fields = getFieldDefinitions($db, $questionnaireId);

    $queries = [
        'text' => "SELECT a.qfid, v.atval AS val
                   FROM qanswer a JOIN atext v ON v.atid = a.aid
                   WHERE a.iid = :iid",
        'integer' => "SELECT a.qfid, v.aival AS val
                      FROM qanswer a JOIN ainteger v ON v.aiid = a.aid
                      WHERE a.iid = :iid
                      ORDER BY a.qfid, v.aisubseqnum",
        'decimal' => "SELECT a.qfid, v.adval AS val
                      FROM qanswer a JOIN adecimal v ON v.adid = a.aid
                      WHERE a.iid = :iid",
        'date' => "SELECT a.qfid, v.aaval AS val
                   FROM qanswer a JOIN adate v ON v.aaid = a.aid
                   WHERE a.iid = :iid"
    ];

    $answers = [];

    foreach ($queries as $type => $sql) {
        $stmt = $db->prepare($sql);
        $stmt->execute(['iid' => $iid]);

        foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $fid = (int) $row['qfid'];

            $value = match ($type) {
                'integer' => (int) $row['val'],
                'decimal' => (float) $row['val'],
                'date' => substr($row['val'], 0, 10),
                default => $row['val']
            };

            if ($fields[$fid]['multiple'] ?? false) {
                $answers[(string) $fid][] = $value;
            } else {
                $answers[(string) $fid] = $value;
            }
        }
    }

    return $answers;
}

function assertQuestionnaireExists(PDO $db, int $questionnaireId): void
{
    $stmt = $db->prepare("SELECT qid FROM questionnaire WHERE qid = :qid");
    $stmt->execute(['qid' => $questionnaireId]);

    if (!$stmt->fetch()) {
        throw new InvalidArgumentException("Questionnaire not found");
    }
}

function getInstanceId(PDO $db, int $uid, int $questionnaireId): ?int
{
    $stmt = $db->prepare(
        "SELECT iid FROM qinstance
         WHERE uid = :uid AND qid = :qid
         ORDER BY iid ASC
         LIMIT 1"
    );

    $stmt->execute(['uid' => $uid, 'qid' => $questionnaireId]);
    $iid = $stmt->fetchColumn();

    return $iid === false ? null : (int) $iid;
}

function getFieldDefinitions(PDO $db, int $questionnaireId): array
{
    $stmt = $db->prepare(
        "SELECT f.fid
         FROM qfield f
         JOIN qgroup g ON g.gid = f.gid
         JOIN qpage p ON p.pid = g.pid
         WHERE p.qid = :qid"
    );

    $stmt->execute(['qid' => $questionnaireId]);
    $ids = array_map('intval', $stmt->fetchAll(PDO::FETCH_COLUMN));

    if (empty($ids)) {
        return [];
    }

    $in = implode(',', array_fill(0, count($ids), '?'));
    $fields = [];

    $stmt = $db->prepare(
        "SELECT ftid, ftstoreas FROM ftext WHERE ftid IN ($in)"
    );
    $stmt->execute($ids);

    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $fields[(int) $row['ftid']] = [
            'kind' => 'text',
            'storeAs' => $row['ftstoreas']
        ];
    }

    $stmt = $db->prepare(
        "SELECT fsid, fsstoreas, fsrangeb, fsrangee
         FROM fslider WHERE fsid IN ($in)"
    );
    $stmt->execute($ids);

    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $fields[(int) $row['fsid']] = [
            'kind' => 'slider',
            'storeAs' => $row['fsstoreas'],
            'min' => (float) $row['fsrangeb'],
            'max' => (float) $row['fsrangee']
        ];
    }

    $stmt = $db->prepare(
        "SELECT fcid, fcoutvalid, fcpresentation
         FROM fchoice WHERE fcid IN ($in)"
    );
    $stmt->execute($ids);

    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $fid = (int) $row['fcid'];

        $fields[$fid]['kind'] = 'choice';
        $fields[$fid]['multiple'] = $row['fcpresentation'] === 'CHECKBOX';
        $fields[$fid]['values'][] = (int) $row['fcoutvalid'];
    }

    return $fields;
}

function buildAnswerRows(array $fields, array $answers): array
{
    $rows = [];

    foreach ($answers as $key => $value) {
        $fid = filter_var($key, FILTER_VALIDATE_INT);

        if ($fid === false || !isset($fields[$fid])) {
            throw new InvalidArgumentException("Invalid question id");
        }

        $field = $fields[$fid];

        $answerRows = match ($field['kind']) {
            'text' => textRows($field, $value),
            'slider' => sliderRows($field, $value),
            default => choiceRows($field, $value)
        };

        // An empty answer means the question is unanswered
        if (!empty($answerRows)) {
            $rows[$fid] = $answerRows;
        }
    }

    return $rows;
}

function textRows(array $field, mixed $value): array
{
    if (!is_string($value) || strlen($value) > 65535) {
        throw new InvalidArgumentException("Invalid text answer");
    }

    if ($value === '') {
        return [];
    }

    if ($field['storeAs'] === 'TEXT') {
        return [['text', $value]];
    }

    if ($field['storeAs'] === 'DATE') {
        $date = DateTime::createFromFormat('!Y-m-d', $value);

        if ($date && $date->format('Y-m-d') === $value) {
            return [['date', $value . ' 00:00:00']];
        }

        throw new InvalidArgumentException("Invalid date answer");
    }

    throw new InvalidArgumentException("Unsupported text field type");
}

function sliderRows(array $field, mixed $value): array
{
    $isInteger = str_starts_with($field['storeAs'], 'INTEGER');

    $validType = $isInteger
        ? is_int($value)
        : (is_int($value) || is_float($value));

    if (!$validType || $value < $field['min'] || $value > $field['max']) {
        throw new InvalidArgumentException("Invalid slider answer");
    }

    return [[$isInteger ? 'integer' : 'decimal', $value]];
}

function choiceRows(array $field, mixed $value): array
{
    $values = $field['multiple'] ? $value : [$value];

    if (!is_array($values)) {
        throw new InvalidArgumentException("Invalid choice answer");
    }

    foreach ($values as $item) {
        if (!is_int($item) || !in_array($item, $field['values'], true)) {
            throw new InvalidArgumentException("Invalid choice answer");
        }
    }

    if (count($values) !== count(array_unique($values))) {
        throw new InvalidArgumentException("Duplicate choice answer");
    }

    return array_map(fn($item) => ['integer', $item], array_values($values));
}

function deleteAnswers(PDO $db, int $iid): void
{
    // Value tables first, because they reference qanswer
    $tables = [
        'atext' => 'atid',
        'ainteger' => 'aiid',
        'adecimal' => 'adid',
        'adate' => 'aaid'
    ];

    foreach ($tables as $table => $column) {
        $db->prepare(
            "DELETE FROM $table
             WHERE $column IN (SELECT aid FROM qanswer WHERE iid = :iid)"
        )->execute(['iid' => $iid]);
    }

    $db->prepare("DELETE FROM qanswer WHERE iid = :iid")
        ->execute(['iid' => $iid]);
}

function insertAnswer(PDO $db, int $iid, int $fid, array $answerRows): void
{
    $db->prepare("INSERT INTO qanswer (iid, qfid) VALUES (:iid, :qfid)")
        ->execute(['iid' => $iid, 'qfid' => $fid]);

    $aid = (int) $db->lastInsertId();

    // The position fills aisubseqnum, which cannot be NULL
    foreach ($answerRows as $position => [$type, $value]) {
        $params = $type === 'integer'
            ? [$aid, $value, $position]
            : [$aid, $value];

        $db->prepare(ANSWER_INSERTS[$type])->execute($params);
    }
}
