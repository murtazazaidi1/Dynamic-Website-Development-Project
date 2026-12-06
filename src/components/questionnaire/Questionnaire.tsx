import { useState, useEffect } from "react";
import { Box, Tab, Tabs, Button, Stack, Alert, CircularProgress } from "@mui/material";
import type { Questionnaire as QuestionnaireData } from "../../types/questionnaire";
import QuestionnairePage from "./QuestionnairePage";
import FinalReport from "../results/FinalReport";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { clearAnswers, saveAnswers } from "../../store/answerSlice";

interface QuestionnaireProps {
  questionnaire: QuestionnaireData;
}

function Questionnaire({ questionnaire }: QuestionnaireProps) {
  const [tabIndex, setTabIndex] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const { saveStatus, loadStatus, error, answers } = useSelector((state: RootState) => state.questionnaire);
  const [savedSnapshot, setSavedSnapshot] = useState<typeof answers | null>(null);
  const isSaving = saveStatus === "loading";
  const isLoading = loadStatus === "loading";
  const busy = isSaving || isLoading;

  useEffect(() => { window.scrollTo(0, 0); }, [tabIndex]);
  const pages = [...questionnaire.pages].sort((a, b) => a.order - b.order);

  const handleSave = async () => {
    if (busy) return;
    try {
      await dispatch(saveAnswers()).unwrap();
      setSavedSnapshot(answers);
    } catch { /* Redux exposes the save error. */ }
  };

  const handleClear = () => {
    if (window.confirm("Clear all answers on this page and the other questionnaire pages? Saved database answers will only change when you save again.")) {
      dispatch(clearAnswers());
      setSavedSnapshot(null);
      setTabIndex(0);
    }
  };

  return (
    <Box>
      <Tabs value={tabIndex} onChange={(_, newIndex: number) => setTabIndex(newIndex)} variant="scrollable">
        {pages.map(page => <Tab key={page.id} label={page.title} disabled={busy} />)}
        <Tab label={questionnaire.results.title} disabled={busy} />
      </Tabs>
      {isLoading && <Alert severity="info" sx={{ mt: 2 }}>Loading your previously saved answers...</Alert>}
      {saveStatus === "success" && savedSnapshot === answers && <Alert severity="success" sx={{ mt: 2 }}>Your answers have been saved successfully.</Alert>}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Box sx={{ mt: 3, opacity: busy ? 0.6 : 1 }} inert={busy}>
        {tabIndex < pages.length ? <QuestionnairePage page={pages[tabIndex]} questionnaire={questionnaire} /> : <FinalReport questionnaire={questionnaire} />}
      </Box>
      <Stack
        direction="row"
        spacing={2}
        useFlexGap
        sx={{ mt: 3, mb: 3, flexWrap: "wrap" }}
>        <Button variant="outlined" disabled={tabIndex === 0 || busy} onClick={() => setTabIndex(tabIndex - 1)}>Previous</Button>
        <Button variant="contained" disabled={tabIndex === pages.length || busy} onClick={() => setTabIndex(tabIndex + 1)}>{tabIndex === pages.length - 1 ? "View Final Report" : "Next"}</Button>
        <Button variant="contained" color="success" disabled={busy || loadStatus === "error"} onClick={handleSave} startIcon={isSaving ? <CircularProgress size={18} color="inherit" /> : undefined}>{isSaving ? "Saving..." : "Save Answers"}</Button>
        <Button variant="outlined" color="error" disabled={busy || loadStatus === "error"} onClick={handleClear}>Clear Answers</Button>
      </Stack>
    </Box>
  );
}
export default Questionnaire;
