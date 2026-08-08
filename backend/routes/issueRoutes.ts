import express from "express"
import { createIssue, deleteIssue, getIssues, updateIssue } from "../controllers/issueController.js";
import { asyncHandler } from "../utils/asynchandler.js";
const app = express()
const router = express.Router(); 


router.post('/',createIssue)
router.get('/',getIssues)
router.get("/", asyncHandler(getIssues));
router.put('/:id' , updateIssue)
router.delete('/:id' , deleteIssue);

export default router