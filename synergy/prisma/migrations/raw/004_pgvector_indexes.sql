-- Synergy Database pgvector Indexes

-- Requires pgvector extension (which is enabled in prisma schema extensions)
CREATE INDEX idx_embedding_vector_hnsw ON "embedding_vector" USING hnsw (embedding vector_cosine_ops);
