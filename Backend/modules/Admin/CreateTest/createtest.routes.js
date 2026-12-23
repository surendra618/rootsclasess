import { requireStaff } from "../../../middleware/requireRole.js"
import express, { Router } from 'express'
import { addQuestion, createTest, deleteQuestion, DeleteTest, getPublishedTests, getQuestionsByTest, getTestQuestionsForStudent, publishTest, updateQuestion, updateTest } from './createtest.controller.js'

const testRouter = Router()

// Staff only: these change tests, or return questions with their answers.
testRouter.post("/create_test",requireStaff,createTest)
testRouter.post("/edit_test",requireStaff,updateTest)
testRouter.post("/delete_test",requireStaff,DeleteTest)

testRouter.post("/add_question",requireStaff,addQuestion)
testRouter.post("/update_question",requireStaff,updateQuestion)
testRouter.post("/get_question",requireStaff,getQuestionsByTest)
testRouter.post("/delete_question",requireStaff,deleteQuestion)


testRouter.post("/isPublish",requireStaff,publishTest)
// Open to students: never includes answers.
testRouter.post("/get_isPublish",getPublishedTests)

testRouter.post("/get_questions",getTestQuestionsForStudent)
export default testRouter   
