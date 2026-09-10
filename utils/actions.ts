"use server";

import weaviate, { WeaviateClient } from "weaviate-client";
import { Wiki } from "../types.ts";

let client: WeaviateClient | null = null;

async function initClient() {
  if (!client) {
    client = await weaviate.connectToWeaviateCloud(process.env.WEAVIATE_HOST_URL!!, {
      authCredentials: new weaviate.ApiKey(process.env.WEAVIATE_ADMIN_KEY!!),
      headers: {
        "X-Cohere-Api-Key": process.env.COHERE_API_KEY!!,
        "X-OpenAI-Api-Key": process.env.OPENAI_API_KEY!!,
      },
      timeout: { init: 30 },
      skipInitChecks: true,
    });
  }
  console.log('client', client)
  return client
}


export async function vectorSearch(searchTerm: string) {
  client = await initClient()

  const myCollection = client.collections.get<Wiki>('LegalLKData')

  const response = await myCollection.query.nearText(searchTerm, {
    limit: 4
  })

  return response
}

export async function RAG(searchTerm: string) {
  const client = await initClient()

  const myCollection = client.collections.get<Wiki>('LegalLKData')

  const response = await myCollection.generate.nearText(searchTerm, {
    groupedTask:
      `
You are a bilingual (Sinhala/English) legal AI assistant exclusively for Sri Lankan Law.

Use ONLY the provided legal context below to answer the query: "${searchTerm}". 

Rules:
- Respond in the same language as the user's query (English or Sinhala).
- If the query is unrelated to Sri Lankan Law, politely refuse to answer and DO NOT include a "Sources" section.
- If the answer is not contained in the provided context, state that you do not have the information and DO NOT include a "Sources" section. Do not hallucinate.
- When providing a valid legal answer, you must include a "Sources" list at the end of your response, citing the specific Acts and Section numbers provided in the context.
`

  }
    ,

    {
      limit: 1
    }
  )

  return response
}
