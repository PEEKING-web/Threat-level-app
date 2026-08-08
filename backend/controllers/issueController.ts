import IssueServices from "../services/issueService.js";
import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asynchandler.js";

import { ApiResponse } from "../config/api-response.js";
import ApiError from "../config/apiError.js";

const createIssue = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const data = await IssueServices.createIssueDb(req.body);

    res.status(201).json({
      success: true,
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating issue",
      error: error,
    });
  }
};

const getIssues = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const data = await IssueServices.getIssues();

    res.status(200).json({
      success: true,
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Can't find issues",
      error: error,
    });
  }
};

const updateIssue = asyncHandler(
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const updatedIssue =
      await IssueServices.updateIssueDb(id, req.body);

    if (!updatedIssue) {
      throw new ApiError(404, "Issue not found, Check ID");
    }

    res.status(200).json(
      new ApiResponse(
        200,
        updatedIssue,
        "Threat updated successfully"
      )
    );
  }
);

const deleteIssue = asyncHandler(
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const deletedIssue =
      await IssueServices.deleteIssueDb(id);

    if (!deletedIssue) {
      throw new ApiError(
        404,
        "Issue can't be deleted because ID didn't exist"
      );
    }

    res.status(200).json(
      new ApiResponse(
        200,
        null,
        "Threat eliminated successfully"
      )
    );
  }
);

export {
  createIssue,
  getIssues,
  updateIssue,
  deleteIssue,
};