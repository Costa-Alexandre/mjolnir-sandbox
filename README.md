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
| L | Segurar para formar e manter a bolha de raios |
| 1 | Equipar ou retirar as luvas. Retirá-las solta o martelo |
| 2 | Equipar ou retirar o cinto |
| J ou K perto do martelo | Pegar Mjölnir e equipar as luvas disponíveis |
| R | Reiniciar a sala |

## Bolha de raios

Com o martelo em mãos, segure **L** até a bolha fechar (0,45 s). Soltar antes cancela a formação. Thor pode andar e pular protegido. A defesa interrompe a carga do golpe e a consagração.

A bolha ativa suspende a regeneração e gasta 10 pontos por segundo. Com o cinto equipado, ela usa primeiro a reserva dourada e depois a azul. Um impacto custa 10 pontos dourados ou 20 azuis. Se restarem apenas 4 dourados, o mesmo impacto consome esses 4 e mais 12 azuis.

**Solte L para explodir a bolha.** Cada ponto disponível nas duas reservas vale 1 de dano para cada alvo em um raio de 72 px. Sem o cinto, a reserva dourada fica preservada. Se a energia acabar, a bolha estoura sem dano. Solte L antes de defender novamente.

Ative **Disparos de treino** para testar os bloqueios e **Alvos de treino** para ver o dano da explosão. Cada alvo tem 100 pontos de vida e reaparece 2 segundos depois de destruído. Ajuste o tempo de formação, o consumo, o custo por impacto e o raio em **Defesa e explosão**.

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
