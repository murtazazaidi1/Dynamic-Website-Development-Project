import { useState, useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline, Box, Dialog, DialogContent, CircularProgress, Typography, Button, Alert, Stack } from "@mui/material";
import type { Questionnaire } from "./types/questionnaire";
import { loadQuestionnaire } from "./services/questionnaireLoader";
import QuestionnaireView from "./components/questionnaire/Questionnaire";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import AuthStatus from "./components/auth/AuthStatus";
import { checkSession } from "./services/authService";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store/store";
import { loadQuestionnaire as setReduxQuestionnaire, loadAnswers, clearAnswers } from "./store/answerSlice";
import "./App.css";

interface Branding {
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  logo: string;
  backgroundImage: string;
}

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [error, setError] = useState("");
  const [branding, setBranding] = useState<Branding | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [authLoading, setAuthLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [authView, setAuthView] = useState<"login" | "register">("login");
  const [viewVersion, setViewVersion] = useState(0);
  const [initialAnswersReady, setInitialAnswersReady] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const { loadStatus, saveStatus, error: answerError } = useSelector((state: RootState) => state.questionnaire);

  useEffect(() => {
    let active = true;
    loadQuestionnaire("questionnaire.json").then(data => {
      if (!active) return;
      dispatch(setReduxQuestionnaire(data));
      setQuestionnaire(data);
    }).catch(() => {
      if (active) setError("Something went wrong while loading the questionnaire.");
    });
    return () => { active = false; };
  }, [dispatch]);

  useEffect(() => {
    fetch("/questionnaires/branding.json").then(response => {
      if (!response.ok) throw new Error("Could not load branding");
      return response.json();
    }).then((data: Branding) => setBranding(data)).catch(error => console.error("Branding error:", error));
  }, []);

  useEffect(() => {
    let active = true;
    checkSession().then(response => {
      if (!active) return;
      if (response.authenticated && response.username) {
        setAuthenticated(true);
        setUsername(response.username);
      }
    }).catch(error => {
      if (!active) return;
      setSessionError("Could not check your session. Please try logging in.");
      console.error("Session error:", error);
    }).finally(() => { if (active) setAuthLoading(false); });
    return () => { active = false; };
  }, []);

  // Keep the dialog open until the initial restore succeeds.
  useEffect(() => {
    if (!authenticated || !questionnaire || authLoading) return;
    let active = true;
    setInitialAnswersReady(false);
    dispatch(loadAnswers()).unwrap().then(() => {
      if (active) setInitialAnswersReady(true);
    }).catch(() => { /* Redux exposes the error to the retry dialog. */ });
    return () => { active = false; };
  }, [authenticated, questionnaire, authLoading, dispatch, loadAttempt]);

  const handleLoginSuccess = (loggedInUsername: string) => {
    dispatch(clearAnswers());
    setInitialAnswersReady(false);
    setUsername(loggedInUsername);
    setSessionError("");
    setViewVersion(previous => previous + 1);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    dispatch(clearAnswers());
    setInitialAnswersReady(false);
    setAuthenticated(false);
    setUsername("");
    setAuthView("login");
    setSessionError("");
    setViewVersion(previous => previous + 1);
  };

  const theme = createTheme({ palette: {
    primary: { main: branding?.primaryColor || "#1976d2" },
    background: { default: branding?.backgroundColor || "#ffffff" },
    text: { primary: branding?.textColor || "#222222" }
  } });

  if (error) return <p>{error}</p>;
  if (!questionnaire) return <p>Loading questionnaire...</p>;

  const showAuthDialog = authLoading || !authenticated || !initialAnswersReady || loadStatus === "loading" || loadStatus === "error";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", p: 3, backgroundColor: theme.palette.background.default,
        backgroundImage: branding?.backgroundImage ? `url("${branding.backgroundImage}")` : "none",
        backgroundSize: "cover", backgroundPosition: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2, mb: 2 }}>
          <Box>{branding?.logo && <Box component="img" src={branding.logo} alt="Questionnaire logo" sx={{ maxWidth: 180, maxHeight: 100 }} />}</Box>
          <Box inert={showAuthDialog || saveStatus === "loading"}>
            <AuthStatus authenticated={authenticated} username={username} loading={authLoading} onLogout={handleLogout} />
          </Box>
        </Box>
        <h1>{questionnaire.title}</h1>
        <p>{questionnaire.description}</p>
        <h2>{questionnaire.introduction.heading}</h2>
        <p>{questionnaire.introduction.text}</p>
        <p>{questionnaire.introduction.instructions}</p>
        <Box inert={showAuthDialog}>
          <QuestionnaireView key={`${questionnaire.id}-${viewVersion}`} questionnaire={questionnaire} />
        </Box>
<Dialog
  open={showAuthDialog}
  onClose={() => {}}
  fullWidth
  maxWidth="xs"
  aria-label="Questionnaire authentication"
>          <DialogContent sx={{ p: 4 }}>
            {authLoading ? (
              <Stack spacing={2} sx={{ alignItems: "center" }}><CircularProgress /><Typography>Checking your session...</Typography></Stack>
            ) : !authenticated ? (
              <>
                {sessionError && <Alert severity="warning" sx={{ mb: 2 }}>{sessionError}</Alert>}
                {authView === "login" ? <Login onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setAuthView("register")} /> : <Register onNavigateToLogin={() => setAuthView("login")} />}
              </>
            ) : loadStatus === "error" ? (
              <Stack spacing={2}>
                <Alert severity="error">{answerError || "Could not restore your saved answers."}</Alert>
                <Button variant="contained" onClick={() => setLoadAttempt(previous => previous + 1)}>Retry</Button>
                <AuthStatus authenticated={authenticated} username={username} loading={false} onLogout={handleLogout} />
              </Stack>
            ) : (
              <Stack spacing={2} sx={{ alignItems: "center" }}><CircularProgress /><Typography>Restoring your saved answers...</Typography></Stack>
            )}
          </DialogContent>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}
export default App;
