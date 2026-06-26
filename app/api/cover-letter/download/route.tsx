import { NextRequest, NextResponse } from "next/server";
import React from "react";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import { Document, Page, Text, StyleSheet } from "@react-pdf/renderer";

import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import type { Job } from "@/types";

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  page: {
    padding: 56,
    fontFamily: "Helvetica",
    fontSize: 11,
    color: "#1a1a1a",
    lineHeight: 1.6,
  },
  subject: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#111111",
  },
  salutation: {
    marginBottom: 12,
  },
  paragraph: {
    marginBottom: 10,
    textAlign: "justify",
  },
  closing: {
    marginTop: 12,
  },
  headerBlock: {
    marginBottom: 20,
    fontSize: 10,
    color: "#333333",
  },
  recipientBlock: {
    marginBottom: 16,
    fontSize: 10,
    color: "#333333",
  },
});

// ---------------------------------------------------------------------------
// PDF Document component
// ---------------------------------------------------------------------------

function CoverLetterPDF({ text }: { text: string }): React.ReactElement<DocumentProps> {
  // Split text into lines and group into logical blocks
  const lines = text.split("\n");
  const blocks: Array<{ type: "header" | "recipient" | "subject" | "salutation" | "body" | "closing" | "empty"; content: string }> = [];
  let hasHeader = false;
  let hasRecipient = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      blocks.push({ type: "empty", content: "" });
      continue;
    }

    // First non-empty lines are typically the sender header
    if (!hasHeader && line.length < 60 && !line.startsWith("Dear") && !line.startsWith("Subject") && !line.startsWith("Kind regards") && !line.startsWith("Sincerely") && !line.startsWith("Best regards") && !line.startsWith("Yours")) {
      blocks.push({ type: "header", content: line });
      hasHeader = true;
      continue;
    }

    // Continue header block for subsequent short lines until we hit a subject/salutation
    if (hasHeader && !hasRecipient && !line.startsWith("Subject") && !line.startsWith("Dear") && line.length < 60) {
      blocks.push({ type: "recipient", content: line });
      hasRecipient = true;
      continue;
    }
    if (hasRecipient && !line.startsWith("Subject") && !line.startsWith("Dear") && line.length < 60) {
      blocks.push({ type: "recipient", content: line });
      continue;
    }

    if (line.startsWith("Subject:")) {
      blocks.push({ type: "subject", content: line });
      continue;
    }

    if (line.startsWith("Dear")) {
      blocks.push({ type: "salutation", content: line });
      continue;
    }

    if (
      line.startsWith("Kind regards") ||
      line.startsWith("Sincerely") ||
      line.startsWith("Best regards") ||
      line.startsWith("Yours")
    ) {
      blocks.push({ type: "closing", content: line });
      continue;
    }

    blocks.push({ type: "body", content: line });
  }

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {blocks.map((block, i) => {
          switch (block.type) {
            case "header":
              return <Text key={i} style={styles.headerBlock}>{block.content}</Text>;
            case "recipient":
              return <Text key={i} style={styles.recipientBlock}>{block.content}</Text>;
            case "subject":
              return <Text key={i} style={styles.subject}>{block.content}</Text>;
            case "salutation":
              return <Text key={i} style={styles.salutation}>{block.content}</Text>;
            case "body":
              return <Text key={i} style={styles.paragraph}>{block.content}</Text>;
            case "closing":
              return <Text key={i} style={styles.closing}>{block.content}</Text>;
            case "empty":
              return <Text key={i} style={{ height: 8 }}>{""}</Text>;
            default:
              return <Text key={i} style={styles.paragraph}>{block.content}</Text>;
          }
        })}
      </Page>
    </Document>
  );
}

// ---------------------------------------------------------------------------
// Route handler
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { jobId } = await req.json();
    if (!jobId) {
      return NextResponse.json(
        { success: false, error: "jobId is required" },
        { status: 400 },
      );
    }

    const insforge = await createInsforgeServer();

    const { data: job, error: jobError } = await insforge.database
      .from("jobs")
      .select("*")
      .eq("id", jobId)
      .eq("user_id", user.id)
      .maybeSingle<Job>();

    if (jobError || !job) {
      return NextResponse.json(
        { success: false, error: "Job not found" },
        { status: 404 },
      );
    }

    if (!job.cover_letter) {
      return NextResponse.json(
        { success: false, error: "No cover letter to download. Generate one first." },
        { status: 400 },
      );
    }

    const buffer = await renderToBuffer(
      <CoverLetterPDF text={job.cover_letter} /> as unknown as React.ReactElement<DocumentProps>,
    );

    const companySlug = (job.company ?? "cover-letter")
      .replace(/[^a-zA-Z0-9]/g, "-")
      .toLowerCase()
      .slice(0, 30);
    const filename = `cover-letter-${companySlug}.pdf`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(buffer.byteLength),
      },
    });
  } catch (error) {
    console.error("[api/cover-letter/download]", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}
