# Central Geoinfo

Site institucional do Laboratório de Geoinformação e Geoinformática. O projeto usa HTML, CSS e JavaScript estáticos. Não precisa de servidor de aplicação, banco de dados, instalação de pacotes ou etapa de compilação.

## Visualizar no computador

Extraia todos os arquivos do ZIP na mesma pasta e abra `index.html` no navegador. A navegação, as páginas e as imagens podem ser conferidas localmente. Teste o envio pela URL pública do site depois de configurar o formulário.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `central-geoinfo`, ou abra o repositório que vai receber o site.
2. Envie o **conteúdo extraído do ZIP** para a raiz da branch `main`. Deixe `index.html` e a pasta `assets/` no mesmo nível. Inclua o arquivo oculto `.nojekyll`.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**. Em **Branch**, escolha **main** e **/ (root)**. Clique em **Save**.
5. Quando a publicação terminar, abra o endereço mostrado na própria tela **Pages**. Um site de projeto costuma usar o formato `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

A estrutura já usa referências relativas para funcionar nesse endereço e em um domínio próprio. Consulte a [documentação oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) para ver os detalhes da configuração de publicação.

## Atualizar o conteúdo

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Apresentação, frentes de atuação, projetos, ciência aberta e colaboração |
| `projeto-camaragibe.html` | Pergunta de pesquisa, método e entregas previstas para o piloto |
| `equipe.html` | Perfis da equipe fundadora |
| `contato.html` | Formulário e canais de contato |
| `assets/config.js` | E-mail, Instagram, GitHub e endereço do formulário |
| `assets/contato.js` | Validação, envio e mensagens do formulário |
| `assets/site.css` | Paleta, tipografia, layout e adaptação a telas menores |
| `assets/` | Marca, imagens e fontes locais |

Em `equipe.html`, cada integrante tem um bloco `<article>` com nome, área de atuação, formação, localidade e contato. Os dois perfis em preparação já têm campos para preencher. Atualize o nome, os campos e a identificação do perfil conforme as informações que o integrante quiser publicar. O link de contato institucional pode ser usado por qualquer perfil.

O piloto de Camaragibe aparece como proposta. Ao iniciar ou publicar o estudo, atualize a situação e acrescente os links das entregas na página do projeto. Para adicionar um novo projeto, copie a estrutura de `projeto-camaragibe.html`, ajuste seu conteúdo e crie o cartão correspondente na seção Projetos de `index.html`.

## Ativar o formulário de contato

O site continua estático no GitHub Pages. O Formspree recebe os formulários e encaminha a notificação ao endereço configurado no serviço.

1. Crie o e-mail institucional. Cadastre-se no [Formspree](https://formspree.io/), verifique o endereço e crie um formulário pelo painel.
2. Nas configurações desse formulário, confira se o e-mail institucional está definido como **Target Email**.
3. Na aba **Integration**, copie a URL do formulário. Ela tem o formato `https://formspree.io/f/<id-do-formulario>`.
4. Abra `assets/config.js` e cole a URL entre aspas no campo `formEndpoint`. No campo `email`, informe o endereço institucional se quiser também exibir um botão de e-mail direto. Use URLs completas com `https://` para `instagram` e `github`, se disponíveis.
5. Publique as alterações no GitHub. Abra **Contato** pelo endereço público, envie uma mensagem de teste e confirme o recebimento na caixa institucional. O e-mail preenchido pelo visitante é usado como endereço de resposta.

O formulário fica desativado enquanto `formEndpoint` estiver vazio. O campo `email` controla o atalho de e-mail direto. O destinatário do formulário é configurado no Formspree. Use apenas a URL pública do formulário no repositório.

Veja a documentação do Formspree sobre [criar e configurar um formulário HTML](https://help.formspree.io/articles/building-your-form/building-an-html-form) e [definir o endereço de resposta](https://help.formspree.io/articles/building-your-form/email-reply-to-address).

## Imagens e fontes

A marca segue a identidade da Central Geoinfo. A vista aérea e os contornos topográficos são ilustrações. O projeto de Camaragibe terá seus próprios mapas quando o trabalho for produzido. As fontes Inter e Space Grotesk são distribuídas com suas licenças SIL Open Font License em `assets/fonts/`.
