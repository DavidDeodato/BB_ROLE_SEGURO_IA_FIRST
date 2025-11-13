## Memory Bank - BB Rolê Seguro

Data: 2025-11-13

- Mudança: Removido segredo hardcoded em `app/api/chat/route.ts` e trocado por `process.env.OPENAI_API_KEY`.
- Infra: Adicionado `env.example` e `.gitignore` para ignorar arquivos `.env*`.
- Doc: README atualizado com instruções de ambiente.
- Ação pendente: Limpeza do histórico Git para remover a chave exposta e rotação da chave na OpenAI.

Próximos passos sugeridos:
- Executar limpeza do histórico (filter-repo/BFG) e force push.
- Revogar e regenerar a chave no painel da OpenAI e atualizar `.env.local`.


