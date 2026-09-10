import { vectorSearch, RAG } from '../../utils/actions';
import weaviate from 'weaviate-client';

// Mock the weaviate-client module
jest.mock('weaviate-client', () => {
  const nearTextQueryMock = jest.fn();
  const nearTextGenerateMock = jest.fn();
  
  const mockCollection = {
    query: {
      nearText: nearTextQueryMock
    },
    generate: {
      nearText: nearTextGenerateMock
    }
  };

  const connectToWeaviateCloudMock = jest.fn().mockResolvedValue({
    collections: {
      get: jest.fn().mockReturnValue(mockCollection)
    }
  });

  return {
    connectToWeaviateCloud: connectToWeaviateCloudMock,
    ApiKey: jest.fn(),
    default: {
      connectToWeaviateCloud: connectToWeaviateCloudMock,
      ApiKey: jest.fn()
    }
  };
});

// Mock environment variables used in actions.ts
process.env.WEAVIATE_HOST_URL = 'http://localhost:8080';
process.env.WEAVIATE_ADMIN_KEY = 'mock-key';
process.env.COHERE_API_KEY = 'mock-cohere';
process.env.OPENAI_API_KEY = 'mock-openai';

describe('Server Actions', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('vectorSearch', () => {
    it('should call Weaviate collection query.nearText with the search term and return results', async () => {
      const weaviateModule = require('weaviate-client');
      // Retrieve Mock collection
      const client = await weaviateModule.connectToWeaviateCloud();
      const mockCollection = client.collections.get('LegalLKData');
      
      const mockResponse = { objects: [{ properties: { text: "mock result" } }] };
      mockCollection.query.nearText.mockResolvedValueOnce(mockResponse);

      const result = await vectorSearch('tenant rights');

      expect(mockCollection.query.nearText).toHaveBeenCalledWith('tenant rights', { limit: 3 });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('RAG', () => {
    it('should call Weaviate generative nearText with expected configuration', async () => {
      const weaviateModule = require('weaviate-client');
      const client = await weaviateModule.connectToWeaviateCloud();
      const mockCollection = client.collections.get('LegalLKData');
      
      const mockResponse = { 
        objects: [{ properties: { text: "mock context" } }],
        generated: "This is a mock AI response."
      };
      mockCollection.generate.nearText.mockResolvedValueOnce(mockResponse);

      const result = await RAG('tenant rights');

      expect(mockCollection.generate.nearText).toHaveBeenCalledWith('tenant rights', expect.objectContaining({
        groupedTask: expect.stringContaining('Use ONLY the provided legal context below to answer the query')
      }), { limit: 1 });
      
      expect(result).toEqual(mockResponse);
    });
  });
});
