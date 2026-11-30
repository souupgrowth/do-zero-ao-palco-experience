# Do Zero ao Palco Experience — 12/12/2026

Site estático responsivo, sem dependências de build. Desktop/tablet a partir de 601px; mobile até 600px.

## Publicação
1. Guarde uma cópia do repositório anterior (Code > Download ZIP).
2. No GitHub, mantenha o arquivo de verificação do Google existente (`googleb02b846a40e4b8e7.html`) e a configuração Pages.
3. Substitua `index.html`, `style.css`, `script.js`, `privacidade.html`, `README.md`, `CNAME` e `sitemap.xml`. Envie também a pasta `img` inteira com os novos arquivos. Arquivos de imagem antigos podem ser excluídos depois de confirmar que a nova versão funciona.
4. Faça commit na branch `main`, na raiz do repositório. Não crie uma pasta externa `landing-dezembro` no repositório.
5. Confira Settings > Pages e a publicação no domínio `experience.dozeroaopalco.com`.

## Antes de publicar
- Validar se o checkout Greenn existente (`https://payfast.greenn.com.br/199050?batch=18354_5LSVWU`) está vinculado à edição de 12/12/2026 e não cobra ingresso em dinheiro. O URL foi reaproveitado do HTML anterior, não confirmado. Se mudar, substitua as três ocorrências no `index.html`.
- Preencher os campos de razão social, CNPJ (quando aplicável) e e-mail de privacidade em `privacidade.html`. A política não constitui revisão jurídica.
- Confirmar grafia dos palestrantes e descrições com a organização (reproduzidas dos PDFs).
- Meta Pixel: ID original 1726442425123804, carregado somente se o visitante autorizar na seção de preferências da política de privacidade. Não há banner para não alterar o layout; a mensuração de visitantes que não optarem será reduzida. Revisar estratégia de consentimento antes de campanhas.
- Fotos dos dois grupos WebP mantidas byte a byte; demais artes recortadas dos PDFs. Nenhum rosto foi regenerado. Tipografia Anton e Montserrat via Google Fonts; sem rede, fontes de fallback.
- As perguntas frequentes estão em HTML nativo (`details`), sem animação. A única animação é a faixa contínua, desativada para quem prefere movimento reduzido.

## Teste local
Abra `index.html` após extrair o ZIP ou rode `python -m http.server 8000` na raiz e visite `http://localhost:8000`.
