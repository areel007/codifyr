"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createAssessment(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const instructions = formData.get("instructions") as string;
  const lessonId = formData.get("lesson_id") as string;

  const { data, error } = await supabase
    .from("assessments")
    .insert({
      title,
      instructions,
      lesson_id: lessonId,
    })
    .select()
    .single();

  if (error) {
    console.log(error);
    throw new Error("Failed to create assessment");
  } else {
    console.log("Assessment created:", data);
    revalidatePath(`/dashboard/lessons/${lessonId}`);
    redirect(`/dashboard/assessments/${data.id}`);
  }
}

export async function createMCQ(formData: FormData) {
  const supabase = await createClient();

  const question = formData.get("question") as string;
  const optionA = formData.get("option_a") as string;
  const optionB = formData.get("option_b") as string;
  const optionC = formData.get("option_c") as string;
  const optionD = formData.get("option_d") as string;
  const optionE = formData.get("option_e") as string;
  const correctOption = formData.get("correct_option") as string;
  const assessmentId = formData.get("assessment_id") as string;

  const { data, error } = await supabase
    .from("mcq_questions")
    .insert({
      question,
      option_a: optionA,
      option_b: optionB,
      option_c: optionC,
      option_d: optionD,
      option_e: optionE,
      correct_option: correctOption,
      assessment_id: assessmentId,
    })
    .select()
    .single();

  if (error) {
    console.log(error);
    throw new Error("Failed to create MCQ");
  } else {
    console.log("MCQ created:", data);
    revalidatePath(`/dashboard/assessments/${assessmentId}`);
    redirect(`/dashboard/assessments/${assessmentId}`);
  }
}

export async function getAllMCQs(assessmentId: string) {
  const supabase = await createClient();

  const { data: mcqs, error } = await supabase
    .from("mcq_questions")
    .select("*")
    .eq("assessment_id", assessmentId);
  // Remove .order() completely

  if (error) {
    console.error("Error fetching mcqs:", error);
    throw new Error("Failed to fetch mcqs");
  }

  return mcqs;
}

export async function getAssessment(lessonId: string) {
  const supabase = await createClient();

  const { data: assessment, error } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", lessonId)
    .single();

  if (error) {
    console.error("Error fetching assessment:", error);
    throw new Error("Failed to fetch assessment");
  }

  return assessment;
}

export async function selectOption(formData: FormData) {
  const supabase = await createClient();

  const studentId = formData.get("student_id") as string;
  const questionId = formData.get("question_id") as string;
  const assessmentId = formData.get("assessment_id") as string; // Make sure this is passed
  const selectedOption = formData.get("selected_option") as string;
  const isCorrect = formData.get("is_correct") as string;
  const submittedAt = new Date().toISOString();

  // Check if response already exists (prevent duplicate submissions)
  const { data: existingResponse } = await supabase
    .from("mcq_responses")
    .select("id")
    .eq("student_id", studentId)
    .eq("question_id", questionId)
    .single();

  if (existingResponse) {
    // Update existing response instead of creating duplicate
    const { error: updateError } = await supabase
      .from("mcq_responses")
      .update({
        selected_option: selectedOption,
        is_correct: isCorrect,
        submitted_at: submittedAt,
      })
      .eq("id", existingResponse.id);

    if (updateError) {
      console.log(updateError);
      throw new Error("Failed to update option");
    }
  } else {
    // Create new response
    const { data, error } = await supabase
      .from("mcq_responses")
      .insert({
        student_id: studentId,
        question_id: questionId,
        selected_option: selectedOption,
        is_correct: isCorrect,
        submitted_at: submittedAt,
      })
      .select()
      .single();

    if (error) {
      console.log(error);
      throw new Error("Failed to select option");
    } else {
      console.log("Option selected:", data);
    }
  }

  // Revalidate and stay on the same assessment page to show next question
  revalidatePath(`/dashboard/assessments`);
  // Don't redirect, just revalidate to show next question
}

export async function getStudentResponses(
  assessmentId: string,
  studentId: string
) {
  const supabase = await createClient();

  try {
    // Since you're using mcq_responses table directly, query it
    const { data: responses, error } = await supabase
      .from("mcq_responses")
      .select(
        `
        question_id, 
        selected_option, 
        is_correct,
        mcq_questions!inner(assessment_id)
      `
      )
      .eq("student_id", studentId)
      .eq("mcq_questions.assessment_id", assessmentId);

    if (error) {
      console.error("Error fetching student responses:", error);
      return [];
    }

    return responses || [];
  } catch (error) {
    console.error("Error in getStudentResponses:", error);
    return [];
  }
}
