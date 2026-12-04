import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Questionnaire, Answers, QuestionnaireState } from "../types/questionnaire"
import { fetchAnswers, postAnswers } from "../services/answerService"

//from what i found online and learned from AI and all, the intial state has to be null as redux neeeds a starting state
const initialState: QuestionnaireState = {
    config: null,
    answers: {},
    currentPage: "",
    saveStatus: "idle",
    loadStatus: "idle",
    error: null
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
        //loads the questionnaire as seen in the name
            loadQuestionnaire: (state, action: PayloadAction<Questionnaire>) => {
                state.config = action.payload
                state.answers = {}
                state.saveStatus = "idle"
                state.loadStatus = "idle"
                state.error = null
            //this sets the current page as the first one
            if(action.payload.pages.length > 0) {
                state.currentPage = action.payload.pages[0].id
            }
        },
        //save the answers so we can use them later on
        answerQuestion: (
            state,
                action: PayloadAction<{ questionId: string; answer: Answers[string] }>
        ) => {
            state.answers[action.payload.questionId] = action.payload.answer
        },
        //multiple pages so we need this to naviate between them
        navigateToPage: (state, action: PayloadAction<string>) => {
            state.currentPage = action.payload
        },
            clearAnswers: (state) => {
        state.answers = {}
    },
        //resets the questionnaire if you wanna start from scratch
        resetQuestionnaire: (state) => {
            state.config = null
            state.answers = {}
            state.currentPage = ""
            state.saveStatus = "idle"
            state.loadStatus = "idle"
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(saveAnswers.pending, (state) => {
                state.saveStatus = "loading"
                state.error = null
            })
            .addCase(saveAnswers.fulfilled, (state) => {
                state.saveStatus = "success"
            })
            .addCase(saveAnswers.rejected, (state, action) => {
                state.saveStatus = "error"
                state.error = action.payload ?? action.error.message ?? "Saving answers failed"
            })
            .addCase(loadAnswers.pending, (state) => {
                state.loadStatus = "loading"
                state.error = null
            })
            .addCase(loadAnswers.fulfilled, (state, action) => {
                state.loadStatus = "success"
                state.answers = action.payload
            })
            .addCase(loadAnswers.rejected, (state, action) => {
                state.loadStatus = "error"
                state.error = action.payload ?? action.error.message ?? "Loading answers failed"
            })
    },
})

export const { loadQuestionnaire, answerQuestion, navigateToPage, resetQuestionnaire, clearAnswers
} = answerSlice.actions

export default answerSlice.reducer