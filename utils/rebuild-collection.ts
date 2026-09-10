import weaviate from "weaviate-client";
import 'dotenv/config'
import * as fs from 'fs';
import { join } from 'path';
import * as readline from 'readline';

async function rebuild() {
    console.log('Connecting to Weaviate Cloud...');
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

    // Step 1: Delete existing collection
    console.log('\n--- Step 1: Deleting existing LegalLKData collection ---');
    try {
        await client.collections.delete('LegalLKData');
        console.log('Collection deleted successfully.');
    } catch (e: any) {
        console.log('Collection did not exist or could not be deleted:', e.message);
    }

    // Step 2: Recreate with proper vectorizer + generative
    console.log('\n--- Step 2: Creating LegalLKData with text2VecCohere + OpenAI generative ---');
    const response = await client.collections.create({
        name: "LegalLKData",
        vectorizers: weaviate.configure.vectorizer.text2VecCohere({
            model: 'embed-multilingual-v3.0',
            sourceProperties: ['title', 'text']
        }),
        generative: weaviate.configure.generative.openAI()
    });
    console.log('Collection created:', response.name);

    // Step 3: Verify config
    const collection = client.collections.get('LegalLKData');
    const config = await collection.config.get();
    console.log('Vectorizer:', JSON.stringify(config.vectorizers?.default?.vectorizer, null, 2));
    console.log('Generative:', JSON.stringify(config.generative, null, 2));

    // Step 4: Re-import data
    console.log('\n--- Step 3: Importing data from LegalLKDataRAG.jsonp ---');
    const filePath = join(process.cwd(), './utils/LegalLKDataRAG.jsonp');
    
    if (!fs.existsSync(filePath)) {
        console.error(`ERROR: Data file not found at ${filePath}`);
        console.log('Please make sure LegalLKDataRAG.jsonp is in the utils/ directory.');
        client.close();
        return;
    }

    const file = readline.createInterface({
        input: fs.createReadStream(filePath),
        terminal: false
    });

    const wiki = client.collections.get('LegalLKData');
    let itemsToInsert: any[] = [];
    let counter = 0;

    for await (const line of file) {
        if (!line.trim()) continue;
        counter++;

        const item = JSON.parse(line);
        itemsToInsert.push({
            title: item.title,
            text: item.text,
            url: item.url
        });

        if (itemsToInsert.length === 2000) {
            console.log(`Inserting batch... (${counter} items processed so far)`);
            const res = await wiki.data.insertMany(itemsToInsert);
            itemsToInsert = [];

            if (res.hasErrors) {
                console.error('Batch insert error!', JSON.stringify(res.errors).slice(0, 500));
                throw new Error("Something went wrong in import!");
            }
        }
    }

    // Insert remaining
    if (itemsToInsert.length > 0) {
        console.log(`Inserting final batch of ${itemsToInsert.length} items...`);
        const res = await wiki.data.insertMany(itemsToInsert);
        if (res.hasErrors) {
            console.error('Final batch error!', JSON.stringify(res.errors).slice(0, 500));
            throw new Error("Something went wrong in import!");
        }
    }

    console.log(`\n✅ Import complete! Total items: ${counter}`);

    // Verify
    const agg = await wiki.aggregate.overAll();
    console.log('Objects in collection:', agg.totalCount);

    client.close();
}

rebuild().catch(console.error);
