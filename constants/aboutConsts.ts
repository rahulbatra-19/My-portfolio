import react from "@/assets/Skills/React.png";
import typeScript from "@/assets/Skills/TypeScript.png";
import nextjs from "@/assets/Skills/NextJS.png";
import reduxToolkit from "@/assets/Skills/ReduxToolkit.png";
import reactNative from "@/assets/Skills/ReactNative.png";
import tailwind from "@/assets/Skills/TailwindCSS.png";
import expo from "@/assets/Skills/expo.png";
import javascript from "@/assets/Skills/js.png";
import type { StaticImageData } from "next/image";

// Backend & Database
import nodejs from "@/assets/Skills/NodeJS.png";
import express from "@/assets/Skills/Express.png";
import oauth from "@/assets/Skills/oauth.png";
import webhook from "@/assets/Skills/webhook.png";
import mongodb from "@/assets/Skills/MongoDB.png";
import mongoose from "@/assets/Skills/Mongoose.png";
import firebase from "@/assets/Skills/Firebase.png";
import Postgres from "@/assets/Skills/postgres.png";
import prisma from "@/assets/Skills/prisma.png";

// Tools & Others
import git from "@/assets/Skills/Git.png";
import github from "@/assets/Skills/Github.png";
import postman from "@/assets/Skills/Postman.png";
import awsS3 from "@/assets/Skills/AWS_S3.png";
import ec2 from "@/assets/Skills/EC2.png";
import lambda from "@/assets/Skills/Lambda.png";
import cloudfront from "@/assets/Skills/CloudFront.png";
import cloudwatch from "@/assets/Skills/CloudWatch.png";
import openSearch from "@/assets/Skills/OpenSearch.png";
import SQS from "@/assets/Skills/SQS.png";
import SES from "@/assets/Skills/SES.png";
import githubActions from "@/assets/Skills/GitHubActions.png";
import docker from "@/assets/Skills/docker.png";
import aws from "@/assets/Skills/aws.png";
// Integrations
import hubspot from "@/assets/Skills/hubspot1.png";
import onedrive from "@/assets/Skills/onedrive.png";
import salesforce from "@/assets/Skills/salesforce1.png";
import slack from "@/assets/Skills/slack.png";
import sharepoint from "@/assets/Skills/sharepoint.png";
import zohocrm from "@/assets/Skills/zohoCrm.png";
import boxDrive from "@/assets/Skills/box.png";
import pipedrive from "@/assets/Skills/pipedrive.png";
import ghl from "@/assets/Skills/ghl.jpg";
import googleWorkspace from "@/assets/Skills/googlemarketplace.png";
import googleAs from "@/assets/Skills/GoogleAS.png";
import dropbox from "@/assets/Skills/dropbox.png";
import revenueCat from "@/assets/Skills/revenueCat.png";
import appsflyer from "@/assets/Skills/appsflyer.png";

import llmApis from "@/assets/Skills/llm-apis.png";
import rag from "@/assets/Skills/rag.png";
import vectorDatabases from "@/assets/Skills/vector-databases.png";
import embeddings from "@/assets/Skills/embeddings.png";
import promptEngineering from "@/assets/Skills/prompt-engineering.png";
import vectorSimilarity from "@/assets/Skills/vector-similarity.png";
import functionCalling from "@/assets/Skills/function-calling.png";
import structuredOutputs from "@/assets/Skills/structured-outputs.png";
import documentChunking from "@/assets/Skills/document-chunking.png";
import contextManagement from "@/assets/Skills/context-management.png";
import tokenOptimization from "@/assets/Skills/token-optimization.png";
import python from "@/assets/Skills/python.png";
import fastapi from "@/assets/Skills/fastapi.png";
import redis from "@/assets/Skills/redis.png";
import cursor from "@/assets/Skills/cursor.png";

export type SkillImage = StaticImageData | string;

export type Skill = {
  name: string;
  image?: SkillImage;
};

export const aboutData = [
  {
    title: "Years of Experience",
    desc: "3+",
  },
  {
    title: "Coding Hours",
    desc: "5K",
  },
  {
    title: "Industry Skills",
    desc: "30",
  },
];

export const skillsData: { category: string; skills: Skill[] }[] = [
  {
    category: "AI & LLMs",
    skills: [
      { name: "LLM APIs", image: llmApis },
      { name: "RAG", image: rag },
      { name: "Vector Databases", image: vectorDatabases },
      { name: "Embeddings", image: embeddings },
      { name: "Semantic Search", image: openSearch },
      { name: "Prompt Engineering", image: promptEngineering },
      { name: "Vector Similarity Search", image: vectorSimilarity },
      { name: "Function Calling", image: functionCalling },
      { name: "Structured Outputs", image: structuredOutputs },
      { name: "Document Chunking", image: documentChunking },
      { name: "Context Management", image: contextManagement },
      { name: "Token Optimization", image: tokenOptimization },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", image: react },
      { name: "Next.js", image: nextjs },
      { name: "TypeScript", image: typeScript },
      { name: "JavaScript", image: javascript },
      { name: "Redux Toolkit", image: reduxToolkit },
      { name: "Tailwind CSS", image: tailwind },
    ],
  },

  {
    category: "Backend",
    skills: [
      { name: "Node.js", image: nodejs },
      { name: "Express", image: express },
      { name: "FastAPI", image: fastapi },
      { name: "Python", image: python },
      { name: "OAuth", image: oauth },
      { name: "Webhooks", image: webhook },
    ],
  },
  {
    category: "Database & Search",
    skills: [
      { name: "MongoDB", image: mongodb },
      { name: "Mongoose", image: mongoose },
      { name: "PostgreSQL", image: Postgres },
      { name: "Prisma", image: prisma },
      { name: "Redis", image: redis },
      { name: "OpenSearch", image: openSearch },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native", image: reactNative },
      { name: "Expo", image: expo },
      { name: "Firebase", image: firebase },
      { name: "RevenueCat", image: revenueCat },
      { name: "AppsFlyer", image: appsflyer },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS EC2", image: ec2 },
      { name: "AWS S3", image: awsS3 },
      { name: "AWS Lambda", image: lambda },
      { name: "AWS SQS", image: SQS },
      { name: "AWS SES", image: SES },
      { name: "CloudFront", image: cloudfront },
      { name: "CloudWatch", image: cloudwatch },
      { name: "Docker", image: docker },
      { name: "GitHub Actions", image: githubActions },
    ],
  },

  {
    category: "Integrations & Automation",
    skills: [
      { name: "HubSpot", image: hubspot },
      { name: "Pipedrive", image: pipedrive },
      { name: "GoHighLevel", image: ghl },
      { name: "Zoho CRM", image: zohocrm },
      { name: "Google Workspace", image: googleWorkspace },
      { name: "Google Apps Script", image: googleAs },
      { name: "Slack", image: slack },
      {
        name: "Salesforce",
        image: salesforce,
      },
      { name: "OneDrive", image: onedrive },
      { name: "SharePoint", image: sharepoint },
      { name: "Box", image: boxDrive },
      { name: "Dropbox", image: dropbox },
    ],
  },

  {
    category: "Tools",
    skills: [
      { name: "Git", image: git },
      { name: "GitHub", image: github },
      { name: "Postman", image: postman },
      { name: "Cursor", image: cursor },
    ],
  },
];
export const topTools = [
  { name: "React", image: react },
  { name: "Next.js", image: nextjs },
  { name: "TypeScript", image: typeScript },
  { name: "Node JS", image: nodejs },
  { name: "MongoDB", image: mongodb },
  { name: "OpenSearch", image: openSearch },
  { name: "AWS", image: aws },
  { name: "React Native", image: reactNative },
];
