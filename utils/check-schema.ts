import weaviate from "weaviate-client";
import 'dotenv/config'

async function checkSchema() {
    const client = await weaviate.connectToWeaviateCloud(process.env.WEAVIATE_HOST_URL!!, {
        authCredentials: new weaviate.ApiKey(process.env.WEAVIATE_ADMIN_KEY!!),
        headers: {
            "X-Cohere-Api-Key": process.env.COHERE_API_KEY!!,
            "X-OpenAI-Api-Key": process.env.OPENAI_API_KEY!!,
        },
        timeout: { init: 30 },
        skipInitChecks: true,
    });

    const ready = await client.isReady();
    console.log('Client ready:', ready);

    try {
        const collection = client.collections.get('LegalLKData');
        const config = await collection.config.get();
        console.log('\n=== Collection Config ===');
        console.log('Name:', config.name);
        console.log('Vectorizer:', JSON.stringify(config.vectorizers, null, 2));
        console.log('Generative:', JSON.stringify(config.generative, null, 2));
        
        // Check object count
        const result = await collection.aggregate.overAll();
        console.log('\nTotal objects:', result.totalCount);
    } catch (e: any) {
        console.error('Error:', e.message);
    }

    client.close();
}

checkSchema();
