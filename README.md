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
| J + ← → ou A D | Girar e carregar no chão. Solte J para arremessar |
| K | Consagrar a pedra |
| 1 | Equipar ou retirar as luvas. Retirá-las solta o martelo |
| 2 | Equipar ou retirar o cinto |
| J ou K perto do martelo | Pegar Mjölnir e equipar as luvas disponíveis |
| R | Reiniciar a sala |

## Arremesso do Mjölnir

Segure J e indique uma direção no chão. Thor gira no lugar. Você pode trocar a direção durante a carga ou soltar o direcional para manter a última direção escolhida. A barra acima de Thor pisca ao completar a carga e mostra a direção do lançamento. O arremesso exige 100% de carga, como o giro de 90°. Soltar J antes disso cancela o arremesso sem gastar energia. Ao soltar J com a carga pronta, Thor termina o giro até o martelo passar no sentido escolhido. Os raios ficam dourados com o cinto equipado e a reserva dourada cheia. O arremesso dourado fica pronto no mesmo tempo que o azul, tem raios maiores e alcança o dobro da distância configurada. O martelo mantém a cor do lançamento até voltar à mão.

Em **Martelo e carga**, ajuste **Alcance do arremesso**. O martelo retorna ao atingir o alcance ou a parede e acompanha Thor mesmo durante um salto. Para girar a sala, solte o direcional antes de começar a carregar com J.

## Faça sua versão

Use **Baixar HTML** na página do jogo para salvar uma cópia completa. Abra o arquivo no navegador para jogar offline ou edite-o em um editor de texto para experimentar mudanças.

Toda a física, a arte em Canvas 2D e a interface estão em [index.html](index.html). Não há dependências externas nem etapa de compilação. O painel permite ajustar os parâmetros ao vivo e salvá-los no próprio navegador.

## Publicar uma versão jogável no Pages

[Escolher um branch e jogar](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html) · [Testar o link da main](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html?branch=main)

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

### 3. Enviar a versão

Confira o nome do branch antes de enviar. A `main` e a `gh-pages` são reservadas à administração.

```sh
git branch --show-current
git add index.html
git diff --cached
git commit -m "Ajusta o salto de Thor"
git push -u origin HEAD
git rev-parse --short=7 HEAD
```

### 4. Conferir e compartilhar o jogo

1. Abra [Testar branches](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html), selecione o branch enviado e clique em **Jogar**.
2. Confira se os sete caracteres do commit exibido correspondem ao início do hash local. Clique dentro do jogo e teste a mudança com o teclado.
3. Clique em **Copiar link**. O link do exemplo ficaria `https://costa-alexandre.github.io/mjolnir-sandbox/branches.html?branch=vbmarc%2Fnovo-salto`. A barra do nome do branch vira `%2F`.
4. **Ao concluir, o agente deve entregar o link jogável, o nome do branch, o commit e um resumo do que testou.** Se só conseguiu testar localmente, informe que a prévia online ainda precisa de verificação.

Para atualizar o mesmo link, faça outro commit no branch e execute `git push`. Reabra o link ou clique em **Jogar** novamente para carregar a atualização. Mantenha o branch enquanto quiser compartilhar a prévia. Excluí-lo desativa o link.

Se o branch não aparecer, recarregue a lista e confira o destino do push com `git remote get-url origin` e `git branch -vv`. Para propor a inclusão no jogo principal, abra um pull request para `main` com o link da prévia.
