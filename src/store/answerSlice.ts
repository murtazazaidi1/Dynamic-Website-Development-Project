import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Questionnaire, Answers, QuestionnaireState } from "../types/questionnaire"
import { fetchAnswers, postAnswers } from "../services/answerService"

// Initial questionnaire state before configuration
// and saved answers are loaded.
const initialState: QuestionnaireState = {
    config: null,
    answers: {},
    currentPage: "",
    saveStatus: "idle",
    loadStatus: "idle",
    error: null,
    activeLoadRequestId: null,
    activeSaveRequestId: null
}

type StateWithQuestionnaire = { questionnaire: QuestionnaireState }

const errorMessage = (error: unknown) =>
    error instanceof Error ? error.message : "Something went wrong"

export const saveAnswers = createAsyncThunk<void, void, { rejectValue: string }>(
    "questionnaire/saveAnswers",
    async (_, { getState, rejectWithValue }) => {
        const { config, answers } = (getState() as StateWithQuestionnaire).questionnaire

        if (!config) {
            return rejectWithValue("Questionnaire is not loaded")
        }

        try {
            await postAnswers(Number(config.id), answers)
        } catch (error) {
            return rejectWithValue(errorMessage(error))
        }
    }
)

export const loadAnswers = createAsyncThunk<Answers, void, { rejectValue: string }>(
    "questionnaire/loadAnswers",
    async (_, { getState, rejectWithValue }) => {
        const { config } = (getState() as StateWithQuestionnaire).questionnaire

        if (!config) {
            return rejectWithValue("Questionnaire is not loaded")
        }

        try {
            return await fetchAnswers(Number(config.id))
        } catch (error) {
            return rejectWithValue(errorMessage(error))
        }
    }
)

const answerSlice = createSlice({
    name: "questionnaire",
    initialState,

    reducers: {
        // Load the questionnaire and initialize its state
        loadQuestionnaire: (state, action: PayloadAction<Questionnaire>) => {
            state.config = action.payload
            state.answers = {}
            state.saveStatus = "idle"
            state.loadStatus = "idle"
            state.error = null
            state.activeLoadRequestId = null
            state.activeSaveRequestId = null
            state.currentPage = action.payload.pages[0]?.id ?? ""
        },

        // Store an answer in Redux
        answerQuestion: (
            state,
            action: PayloadAction<{ questionId: string; answer: Answers[string] }>
        ) => {
            state.answers[action.payload.questionId] = action.payload.answer
        },

        // Navigate between questionnaire pages
        navigateToPage: (state, action: PayloadAction<string>) => {
            state.currentPage = action.payload
        },

        // Clear personal answers while keeping the questionnaire visible
        clearAnswers: (state) => {
            state.answers = {}
            state.saveStatus = "idle"
            state.loadStatus = "idle"
            state.error = null
            state.activeLoadRequestId = null
            state.activeSaveRequestId = null
            state.currentPage = state.config?.pages[0]?.id ?? ""
        },

        // Reset the entire questionnaire state
        resetQuestionnaire: (state) => {
            state.config = null
            state.answers = {}
            state.currentPage = ""
            state.saveStatus = "idle"
            state.loadStatus = "idle"
            state.error = null
            state.activeLoadRequestId = null
            state.activeSaveRequestId = null
        },
    },

    extraReducers: (builder) => {
        builder

            // Saving answers
            .addCase(saveAnswers.pending, (state, action) => {
                state.saveStatus = "loading"
                state.error = null
                state.activeSaveRequestId = action.meta.requestId
            })

            .addCase(saveAnswers.fulfilled, (state, action) => {
                if (state.activeSaveRequestId !== action.meta.requestId) {
                    return
                }

                state.saveStatus = "success"
                state.activeSaveRequestId = null
            })

            .addCase(saveAnswers.rejected, (state, action) => {
                if (state.activeSaveRequestId !== action.meta.requestId) {
                    return
                }

                state.saveStatus = "error"
                state.error = action.payload ?? action.error.message ?? "Saving answers failed"
                state.activeSaveRequestId = null
            })

            // Loading previously saved answers
            .addCase(loadAnswers.pending, (state, action) => {
                state.loadStatus = "loading"
                state.error = null
                state.activeLoadRequestId = action.meta.requestId
            })

            .addCase(loadAnswers.fulfilled, (state, action) => {
                if (state.activeLoadRequestId !== action.meta.requestId) {
                    return
                }

                state.loadStatus = "success"
                state.answers = action.payload
                state.activeLoadRequestId = null
            })

            .addCase(loadAnswers.rejected, (state, action) => {
                if (state.activeLoadRequestId !== action.meta.requestId) {
                    return
                }

                state.loadStatus = "error"
                state.error = action.payload ?? action.error.message ?? "Loading answers failed"
                state.activeLoadRequestId = null
            })
    },
})

export const {
    loadQuestionnaire,
    answerQuestion,
    navigateToPage,
    resetQuestionnaire,
    clearAnswers
} = answerSlice.actions

export default answerSlice.reducer