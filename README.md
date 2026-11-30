# site-teste

Site de teste do fluxo completo: código local → GitHub → deploy automático no GitHub Pages → HTTPS.

**No ar:** https://web-lucasmoraesp01.github.io/site-teste/

## Rodar localmente

```powershell
npm install
npm run dev
```
Abre em http://localhost:4321/site-teste/

## Publicar uma alteração

```powershell
git add .
git commit -m "feat: descreva a alteração"
git push
```
O workflow `.github/workflows/deploy.yml` instala com `npm ci`, roda `npm audit`, gera o build e publica. Acompanhe na aba **Actions** do repositório.

## Voltar uma versão

```powershell
git revert HEAD
git push
```

## Segurança

- Actions fixadas por SHA; Dependabot atualiza dependências e actions toda semana.
- CSP por meta tag em produção (o GitHub Pages não permite headers HTTP próprios).
- Página marcada `noindex` por ser teste — remova a tag `robots` para indexar.
