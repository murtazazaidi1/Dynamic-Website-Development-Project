-- LAB UAS Student Feedback Questionnaire
-- Questionnaire ID: 1001
-- IMPORTANT:
-- Import the teacher's database schema before this file.
-- Select the correct database in phpMyAdmin.

START TRANSACTION;
-- Default company for freely registered users
INSERT INTO `company` (`cid`, `name`)
VALUES ('PUBLIC', 'Public Users')
ON DUPLICATE KEY UPDATE cid = cid;

INSERT INTO `questionnaire` (`qid`, `predecessor`, `description`, `root`, `active`) VALUES (1001, NULL, 'LAB UAS Student Feedback Questionnaire', NULL, 1);
INSERT INTO `qpage` (`pid`, `ptitle`, `pseqnum`, `qid`, `pgeneralinline`, `pgeneralfile`, `pscope`) VALUES (1001101, 'Teaching and Learning', 1, 1001, '', '', 'ALL');
INSERT INTO `qpage` (`pid`, `ptitle`, `pseqnum`, `qid`, `pgeneralinline`, `pgeneralfile`, `pscope`) VALUES (1001102, 'Campus and Facilities', 2, 1001, '', '', 'ALL');
INSERT INTO `qpage` (`pid`, `ptitle`, `pseqnum`, `qid`, `pgeneralinline`, `pgeneralfile`, `pscope`) VALUES (1001103, 'Student Support', 3, 1001, '', '', 'ALL');
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001201, 1001101, 1, 'Teaching Quality', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001202, 1001101, 2, 'Course Content', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001203, 1001101, 3, 'Learning Experience', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001204, 1001102, 1, 'Campus Facilities', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001205, 1001102, 2, 'Study Spaces', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001206, 1001102, 3, 'Campus Environment', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001207, 1001103, 1, 'Student Services', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001208, 1001103, 2, 'Academic Guidance', NULL);
INSERT INTO `qgroup` (`gid`, `pid`, `gseqnum`, `gtitle`, `hostgid`) VALUES (1001209, 1001103, 3, 'Student Wellbeing', NULL);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001301, 1001201, 1, 'How satisfied are you with the overall teaching quality?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001301, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001302, 1001201, 2, 'How clearly do teachers explain course topics?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001302, 'Not clearly', 1, 1, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001302, 'Somewhat clearly', 2, 3, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001302, 'Very clearly', 3, 5, 'RADIO', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001303, 1001202, 1, 'How relevant is the course content to your studies?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001303, 'Not relevant', 1, 1, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001303, 'Somewhat relevant', 2, 3, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001303, 'Very relevant', 3, 5, 'BOXDROPDOWN', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001304, 1001202, 2, 'What would you improve about the course content?', NULL);
INSERT INTO `ftext` (`ftid`, `ftlabel`, `ftstoreas`) VALUES (1001304, 'Write your feedback here', 'TEXT');
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001305, 1001204, 1, 'How satisfied are you with the campus facilities?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001305, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001306, 1001204, 2, 'Which campus facilities do you use regularly?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001306, 'Library', 1, 1, 'CHECKBOX', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001306, 'Computer labs', 2, 2, 'CHECKBOX', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001306, 'Cafeteria', 3, 3, 'CHECKBOX', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001306, 'Study rooms', 4, 4, 'CHECKBOX', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001307, 1001205, 1, 'How suitable are the study spaces for your needs?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001307, 'Not suitable', 1, 1, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001307, 'Moderately suitable', 2, 3, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001307, 'Very suitable', 3, 5, 'RADIO', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001308, 1001205, 2, 'What improvements would you suggest for study spaces?', NULL);
INSERT INTO `ftext` (`ftid`, `ftlabel`, `ftstoreas`) VALUES (1001308, 'Write your suggestions here', 'TEXT');
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001309, 1001207, 1, 'How satisfied are you with student support services?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001309, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001310, 1001207, 2, 'When did you last use a student support service?', NULL);
INSERT INTO `ftext` (`ftid`, `ftlabel`, `ftstoreas`) VALUES (1001310, '', 'DATE');
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001311, 1001208, 1, 'How helpful is the academic guidance you receive?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001311, 'Not helpful', 1, 1, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001311, 'Somewhat helpful', 2, 3, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001311, 'Very helpful', 3, 5, 'BOXDROPDOWN', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001312, 1001208, 2, 'What additional academic support would you like?', NULL);
INSERT INTO `ftext` (`ftid`, `ftlabel`, `ftstoreas`) VALUES (1001312, 'Write your answer here', 'TEXT');
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001313, 1001203, 1, 'How satisfied are you with your overall learning experience?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001313, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001314, 1001203, 2, 'How well do learning activities help you understand the material?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001314, 'Not well', 1, 1, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001314, 'Moderately well', 2, 3, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001314, 'Very well', 3, 5, 'RADIO', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001315, 1001206, 1, 'How comfortable do you feel studying on campus?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001315, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001316, 1001206, 2, 'How would you rate the cleanliness and atmosphere of the campus?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001316, 'Poor', 1, 1, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001316, 'Average', 2, 3, 'RADIO', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001316, 'Excellent', 3, 5, 'RADIO', 0);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001317, 1001209, 1, 'How satisfied are you with the support available for student wellbeing?', NULL);
INSERT INTO `fslider` (`fsid`, `fsstoreas`, `fslabel`, `fsrangeb`, `fsrangee`) VALUES (1001317, 'INTEGER', '', 1, 5);
INSERT INTO `qfield` (`fid`, `gid`, `fseqnum`, `ftitle`, `root`) VALUES (1001318, 1001209, 2, 'How easy is it to find information about wellbeing services?', NULL);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001318, 'Difficult', 1, 1, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001318, 'Somewhat easy', 2, 3, 'BOXDROPDOWN', 0);
INSERT INTO `fchoice` (`fcid`, `fclabel`, `fcseqnum`, `fcoutvalid`, `fcpresentation`, `fcsubseqnum`) VALUES (1001318, 'Very easy', 3, 5, 'BOXDROPDOWN', 0);

COMMIT;
