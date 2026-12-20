# Mjölnir · A sala que gira

[**Jogar no navegador**](https://costa-alexandre.github.io/mjolnir-sandbox/) · [Ver o código](index.html) · [Baixar ZIP](https://github.com/Costa-Alexandre/mjolnir-sandbox/archive/refs/heads/main.zip)

Um protótipo de movimento e combate em uma sala que gira. Use um teclado para jogar.

## Experimente o primeiro giro

Ande até um dos cantos inferiores e fique de frente para a parede. Segure **J** até o martelo emitir raios azuis e solte para girar 90°.

Para testar 180°, reinicie com **R** e segure **K** sobre a pedra central até encher o aro dourado. Caminhe até o canto e segure **J** até completar a carga dourada. Solte e prepare-se para cair.

| Tecla | Ação |
| --- | --- |
| ← → ou A D | Andar |
| Espaço | Pular |
| J | Golpear ou segurar para carregar |
| K | Consagrar a pedra |
| 1 | Equipar ou retirar as luvas. Retirá-las solta o martelo |
| 2 | Equipar ou retirar o cinto |
| J ou K perto do martelo | Pegar Mjölnir e equipar as luvas disponíveis |
| R | Reiniciar a sala |

## Faça sua versão

Use **Baixar HTML** na página do jogo para salvar uma cópia completa. Abra o arquivo no navegador para jogar offline ou edite-o em um editor de texto para experimentar mudanças.

Toda a física, a arte em Canvas 2D e a interface estão em [index.html](index.html). Não há dependências externas nem etapa de compilação. O painel permite ajustar os parâmetros ao vivo e salvá-los no próprio navegador.

## Publicar uma versão jogável no Pages

[Mapa dos Mundos](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html) · [Testar o link da main](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html?branch=main)

**Basta enviar o branch para este repositório.** A página de prévias carrega o `index.html` do último commit do branch escolhido. Não é preciso fazer merge, abrir pull request, configurar o Pages ou criar um workflow. O [jogo principal](https://costa-alexandre.github.io/mjolnir-sandbox/) continua usando a `main`.

### 1. Criar o branch

Para colaboradores e agentes de código. Aceite o convite no GitHub e use uma conta com acesso de escrita. Se ainda não tiver uma cópia local, execute os comandos a seguir.

```sh
git clone https://github.com/Costa-Alexandre/mjolnir-sandbox.git
cd mjolnir-sandbox
```

Na raiz do projeto, confira se `origin` aponta para `Costa-Alexandre/mjolnir-sandbox`. A página só lista branches deste repositório. Se houver alterações locais, preserve-as antes de trocar de branch.

```sh
git remote get-url origin
git status --short
git fetch origin
git switch -c vbmarc/novo-salto origin/main
```

Troque `vbmarc/novo-salto` por um nome novo para cada experimento. Para continuar uma versão existente, use `git switch vbmarc/novo-salto` depois do fetch.

### 2. Implementar e testar

- Edite **`index.html` na raiz**. Mantenha JavaScript, CSS e recursos dentro desse arquivo. A prévia roda em um iframe isolado e bloqueia requisições externas, inclusive para outros arquivos do repositório.
- Se precisar de imagens ou áudio, incorpore os dados no HTML. Trate o acesso a `localStorage` como opcional, pois pode estar bloqueado na prévia.
- Abra o arquivo no navegador, teste o teclado e a mecânica alterada. Verifique se o jogo inicia sem erros no console.
- O repositório e os branches são públicos. Mantenha credenciais e dados privados fora dos commits.

### Orientação para agentes e colaboradores

Ao criar ou retomar um branch de experimento, confira o nome com `git branch --show-current` e revise as mudanças em relação à versão de origem. Antes de publicar, crie ou atualize **`BRANCH.json` na raiz do próprio branch**. Inclua o arquivo no commit junto com a versão jogável.

```json
{
  "branch": "vbmarc/novo-salto",
  "resumo": "Pule de novo no ar para alcançar plataformas mais altas. Segure Espaço para carregar o salto dourado."
}
```

- Use o nome exato do branch, incluindo o prefixo. Isso evita que uma versão herde o resumo de outra.
- Escreva até 240 caracteres em português, em texto simples. Explique o que a versão tem de especial e como testar. Resuma o experimento inteiro, mesmo que o último commit seja um ajuste pequeno.
- Depois do push, clique no medalhão ou no nome do branch para testar. No computador, passe o mouse sobre qualquer branch para conferir o resumo, o autor e o tempo desde o commit. No celular, toque no medalhão para jogar diretamente.

Sem um resumo válido, o painel usa a descrição inicial dos experimentos antigos ou o título do último commit para branches novos.

### 3. Enviar a versão

Confira o nome do branch antes de enviar. A `main`, a `gh-pages` e a `mjolnir-history` são reservadas à administração.

```sh
git branch --show-current
git add index.html BRANCH.json
git diff --cached
git commit -m "Ajusta o salto de Thor"
git push -u origin HEAD
git rev-parse --short=7 HEAD
```

### 4. Conferir e compartilhar o jogo

1. Abra [Testar branches](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html), clique no medalhão do branch enviado.
2. Confira se os sete caracteres do commit exibido correspondem ao início do hash local. Clique dentro do jogo e teste a mudança com o teclado.
3. Clique em **Copiar link**. O link do exemplo ficaria `https://costa-alexandre.github.io/mjolnir-sandbox/branches.html?branch=vbmarc%2Fnovo-salto`. A barra do nome do branch vira `%2F`.
4. **Ao concluir, o agente deve entregar o link jogável, o nome do branch, o commit e um resumo do que testou.** Se só conseguiu testar localmente, informe que a prévia online ainda precisa de verificação.

Para atualizar o mesmo link, faça outro commit no branch e execute `git push`. Aguarde a atualização do índice e recarregue o link. Mantenha o branch enquanto quiser compartilhar a prévia. Excluí-lo desativa o link.

Se o branch não aparecer, recarregue a lista e confira o destino do push com `git remote get-url origin` e `git branch -vv`. Para propor a inclusão no jogo principal, abra um pull request para `main` com o link da prévia.

## Novidades dos branches

A [tela de branches](branches.html) consulta o repositório público [Costa-Alexandre/mjolnir-sandbox](https://github.com/Costa-Alexandre/mjolnir-sandbox). O selo **Novo** identifica os três branches com os commits mais recentes, usando a data do commit como aproximação da publicação. O autor exibido é o do último commit. Clique no medalhão ou no nome para abrir a versão do branch. A `main` segue a mesma ordem dos outros branches. Use **← Branches** para voltar ao histórico, inclusive em tela cheia. A `gh-pages` fica fora da árvore. O mapa e os resumos usam uma única requisição de dados. Ao jogar, a página busca o HTML do commit indicado no índice.

### Publicação do histórico

O [workflow de histórico](.github/workflows/history.yml) usa o histórico completo dos branches remotos. Ele publica apenas `history.json` no branch reservado `mjolnir-history`. Esse branch fica fora do mapa. Não há mudança na configuração do Pages nem commits automáticos na `main`.

O workflow deve estar na branch padrão de `Costa-Alexandre/mjolnir-sandbox`, com GitHub Actions habilitado e permissão para escrever em `mjolnir-history`. O primeiro push com o workflow gera o índice. Também é possível executar **Actions → Histórico dos branches → Run workflow**.

Pushes em branches que contêm o workflow acionam a geração. A criação e a exclusão de branches também disparam a atualização. Para branches antigos sem o workflow, há uma verificação agendada aos minutos 17 e 47 de cada hora. O agendamento do GitHub e o cache do conteúdo público podem atrasar a atualização. Quando o índice não muda, nenhum commit é criado.

Para testar em um servidor local em `localhost` ou `127.0.0.1`, gere o arquivo ao lado de `branches.html` com Python 3.9 ou posterior. Use um clone completo do sandbox com os branches de `origin` atualizados.

```sh
git fetch --prune origin
python3 scripts/generate-history.py > history.json
node --test tests/*.test.cjs
```

Se o clone do sandbox estiver em outra pasta, passe o caminho como argumento ao gerador. A página publicada lê o arquivo de `mjolnir-history` e guarda o último índice disponível no navegador para uso em caso de falha.

### Mapa dos Mundos

A `main` fica na base da árvore e representa a linha principal do histórico. Os outros medalhões aparecem em grade, do branch mais recente ao mais antigo. Clique para jogar. Passe o mouse ou use Tab para destacar o medalhão em amarelo e os galhos e medalhões ancestrais em azul. Os galhos mais finos representam pais adicionais de merges ou branches no mesmo commit. O mapa usa o histórico disponível e omite as sequências de commits intermediários.

As nove ilustrações têm 24 variações de cor, atribuídas pelo nome do branch. A ordem de publicação não altera a aparência. Depois de 216 combinações, o mapa reutiliza estilos.
