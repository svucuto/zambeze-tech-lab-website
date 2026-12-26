# Zambeze Tech Lab, Lda. — website institucional

Website estático em português de Moçambique. HTML5, CSS e JavaScript, sem dependências de produção, backend, autenticação, analytics ou formulários com envio simulado.

## Endereços

Endereço oficial: https://zambezetechlab.com/
Endereço anterior do GitHub Pages (histórico): https://svucuto.github.io/zambeze-tech-lab-website/
Repositório: https://github.com/svucuto/zambeze-tech-lab-website
O estado efectivo da publicação e os resultados de produção constam no relatório de entrega.

## Organização

- `index.html`: página institucional, serviços, sobre, HIS, portfólio, compromissos, metodologia e contactos.
- `privacidade.html`: informação correspondente às funcionalidades implementadas.
- `404.html`: recuperação de páginas inexistentes.
- `assets/css/style.css`: estilos, identidade e adaptação aos ecrãs.
- `assets/js/main.js`: menu móvel, ano e composição de mensagem WhatsApp.
- `assets/images/`: logótipo original e derivados, partilha social e capturas reais do portfólio.
- `assets/icons/`: favicon, Apple Touch e ícones de 192 e 512 px.
- `site.config.json`: contactos, identidade e URL.
- `scripts/configure.mjs`: sincronização de contactos e URL para HTML estático.
- `robots.txt`, `sitemap.xml`, `site.webmanifest`: descoberta e metadados.
- `.github/workflows/pages.yml`: publicação automática da pasta pública por GitHub Actions.

## Identidade visual

O único símbolo utilizado é o ficheiro fornecido pelo proprietário, preservado em `assets/images/logotipo-original.png` (358 × 344 px). O azul dominante extraído directamente dos píxeis é **#002D52**, RGB **0, 45, 82**. O recorte das margens e a remoção matemática do fundo branco originam o PNG transparente e o WebP sem redesenhar o símbolo. O símbolo é apresentado sobre uma placa branca nos fundos escuros. Os ícones conservam o símbolo completo; não existe uma identidade alternativa.

Os SVG pequenos da interface são ícones funcionais genéricos, sem substituir o logótipo. A composição visual da secção inicial representa os serviços e não é uma captura de um produto.

## Contactos confirmados

- Telefone e WhatsApp: +258 86 010 1028, a partir do número fornecido pelo proprietário e do indicativo de Moçambique.
- Localização: Tete, Moçambique.
- Email institucional: geral@zambezetechlab.com (Zoho Mail; envio e recepção confirmados pelo proprietário).
- Redes sociais: ainda não fornecidas; não publicadas.

## Actualização

1. Edite os dados em `site.config.json`.
2. Execute `node scripts/configure.mjs` (Node 22 ou posterior recomendado apenas para manutenção).
3. Reveja as páginas e a política de privacidade. O sincronizador actualiza o e-mail já publicado; novos canais requerem acrescentar os elementos HTML correspondentes.
4. Actualize os serviços e as mensagens em `index.html`; mantenha cada CTA relacionado com o serviço.
5. Para novos produtos, acrescente um artigo à secção `#produtos`, indicando o estado real do produto. Não mude o estado do HIS sem validação do proprietário.
6. Para novos casos, obtenha autorização e use capturas reais; acrescente um artigo a `#portfolio`.
7. Teste no navegador, crie um commit e envie para `main`. Acompanhe a execução **Publicar website no GitHub Pages** no separador Actions.

Não precisa de executar npm nem de instalar bibliotecas para servir este website. O script de sincronização é opcional para simples edições de conteúdo; os ficheiros publicados são HTML, CSS e JS prontos a servir.

## Pré-visualização

Na pasta do website, execute `python -m http.server 4173 --bind 127.0.0.1` e abra `http://127.0.0.1:4173/`. Antes de publicar, teste a página na raiz e, se necessário, num subdirectório para validar os caminhos relativos.

## GitHub Pages

Configure **Settings → Pages → Source: GitHub Actions**. O workflow publica apenas as páginas, assets, robots, sitemap e manifest. Documentação, configuração, scripts e ficheiros Git não entram no artefacto servido.

O HTTPS é fornecido pelo GitHub Pages. Confirme a opção Enforce HTTPS quando disponível. Para mudar de endereço, actualize `site.config.json`, execute o sincronizador e reveja canonical, Open Graph, JSON-LD, sitemap, robots e a página 404. Os endereços absolutos na 404 permitem recuperar também URLs inválidos em caminhos profundos.

O domínio próprio serve o `robots.txt` na raiz. O ficheiro referencia o sitemap no endereço oficial.

## Formulário e privacidade

O formulário usa validação HTML nativa e compõe uma ligação `wa.me` no navegador. O botão flutuante permite abrir uma conversa WhatsApp em todas as páginas, mesmo sem JavaScript. O visitante revê e envia a mensagem no WhatsApp; o website não afirma que enviou nem guarda os campos em cookies, localStorage ou servidor próprio. Com JavaScript desactivado, permanece uma ligação directa para WhatsApp e instruções para o pedido.

O preenchimento não substitui uma proposta comercial. O serviço externo pode receber o conteúdo da ligação quando esta é aberta. Não introduzir dados clínicos, credenciais ou informação confidencial. Antes de introduzir analytics ou um fornecedor de formulários, obter autorização e rever a política de privacidade.

## Google Search Console

1. Depois da publicação validada, adicionar a propriedade **Domínio** com `zambezetechlab.com` no Google Search Console (ou Prefixo de URL com o endereço HTTPS exacto).
2. Verificar a propriedade com o registo DNS TXT de verificação fornecido pela Google.
3. Manter o registo de verificação e confirmar a titularidade.
4. Submeter `sitemap.xml` e inspeccionar o URL da página inicial.
5. Acompanhar indexação e eventuais erros. A publicação e a existência do sitemap não garantem indexação.

## Domínio próprio

O domínio `zambezetechlab.com` foi adquirido e configurado pelo proprietário no GitHub Pages e na Namecheap. O workflow usa GitHub Actions; o domínio é gerido em Settings → Pages. Manter os registos DNS oficiais e o TXT de verificação, bem como Enforce HTTPS. Em futuras mudanças de domínio, actualizar os metadados, o sitemap, robots e a auditoria de qualidade.

## Qualidade e limites

As evidências e as pontuações efectivamente medidas são entregues no relatório e nos ficheiros de teste. Lighthouse não constitui uma auditoria integral de WCAG 2.2 AA. Não há afirmações de indexação, certificação, resultados comerciais, clientes adicionais ou disponibilidade comercial do HIS.

A autorização do caso ANUDSE-ZU e do logótipo provém do proprietário. A referência é https://svucuto.github.io/anudse-zu-website/. As capturas são reais e não foram geradas por IA.

O código e os recursos institucionais não têm uma licença de reutilização concedida a terceiros. Os direitos sobre as identidades e os conteúdos pertencem aos respectivos titulares.
