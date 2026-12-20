# Mjölnir · Torre de saltos

[**Jogar a torre**](https://costa-alexandre.github.io/mjolnir-sandbox/branches.html?branch=torre-de-saltos) · [Ver o código](index.html) · [Decisões de design](DECISOES.md)

Suba 890 px pelas 15 plataformas. A câmera acompanha Thor e o giro da sala fica bloqueado, inclusive no golpe de cima para baixo. As plataformas deixam Thor passar por baixo e seguram seus pés na descida.

- **Azul** indica um salto duplo. Aperte Espaço de novo perto do ponto mais alto. No touch, volte o joystick ao centro e empurre para cima outra vez.
- **Losango dourado** repõe energia para pelo menos um salto do raio ao pousar. Mantenha o cinto equipado. Se errar, pouse de novo no losango para repetir.
- **Sem luvas** marca os dois vãos mais altos. Retire as luvas com 1 nas plataformas 7 e 11 se ainda estiver usando. O martelo fica onde caiu. Como no protótipo do Marcelo, o segundo impulso continua disponível sem o martelo.
- As alturas foram calibradas com os valores padrão. Para repetir o percurso, pressione R.

| Tecla | Ação |
| --- | --- |
| ← → ou A D | Andar |
| Espaço | Pular |
| Espaço no ar | Salto do raio: com ouro na reserva, gasta meia barra dourada e Mjölnir lança Thor mais alto, flutuando mais tempo |
| Espaço no ar sem ouro | Pulo azul: Thor ergue Mjölnir e o pouco de energia azul do martelo o puxa para cima (pulo fraco, gasta 1/4 da azul) |
| ← → no ar | Controlar a direção do pulo |
| J durante o salto do raio | Golpe no chão: Thor para no ar com o martelo nas duas mãos, mergulha e solta raios pelo chão. |
| J | Golpear ou segurar para carregar |
| K | Consagrar a pedra |
| 1 | Equipar ou retirar as luvas. Retirá-las solta o martelo |
| 2 | Equipar ou retirar o cinto |
| J ou K perto do martelo | Pegar Mjölnir e equipar as luvas disponíveis |
| R | Reiniciar a torre |

## Faça sua versão

Use **Baixar HTML** na página do jogo para salvar uma cópia completa. Abra o arquivo no navegador para jogar offline ou edite-o em um editor de texto para experimentar mudanças.

Toda a física, a arte em Canvas 2D e a interface estão em [index.html](index.html). O motivo de cada mecânica está em [DECISOES.md](DECISOES.md). Ao mudar uma mecânica, acrescente lá o que mudou e por quê. Não há dependências externas nem etapa de compilação. O painel permite ajustar os parâmetros ao vivo e salvá-los no próprio navegador.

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
