# Decisões de design · Mjölnir

Este arquivo registra **por que** cada mecânica é do jeito que é. Toda mudança no jogo deve acrescentar uma entrada aqui, com a ideia, o motivo e o que foi descartado. Assim, quem for alterar algo vê a lógica antes de mexer.

Formato de cada entrada: data, branch e commit, **o que mudou**, **por quê**, **o que foi descartado e por quê**, e os ajustes do painel.

---

## Princípios que guiaram as decisões

1. **Jogabilidade fluida vem primeiro.** Nenhuma ação comum, como correr e pular, pode ser travada ou atrasada por uma mecânica especial. Se um poder exige segurar botão ou agachar no meio do movimento, ele está no lugar errado.
2. **Toda energia sai de Mjölnir.** Raio, impulso e pulo extra nascem do martelo, com Thor erguendo o braço. Nada de pulos "mágicos" no vazio: o jogador precisa ver de onde vem a força.
3. **Ouro é o recurso forte, azul é o fraco.** A barra dourada paga os efeitos grandes (giro de 180°, salto do raio). A azul paga os pequenos (giro de 90°, pulo azul).
4. **Mecânicas novas devem conversar com a principal**, que é girar a sala batendo o martelo no canto.

---

## 2026-12-17 · Salto do raio, golpe no chão e pulo azul

Branch `vbmarc/super-salto`. Conversa entre Marcelo e Claude.

### Ponto de partida (já existia na `main`)
- Golpe carregado com **J** de frente para o canto inferior gira a sala 90° com a carga azul e 180° com a carga dourada (cinto + pedra consagrada com K).
- Marcelo confirmou que o giro de 180° já estava pronto, então ele não foi alterado.

### 1. Primeira ideia: salto dourado com J + Espaço (`93c664c`, substituída)
- **Ideia:** a energia dourada, que já aumenta a força da batida, também daria um salto com o dobro da altura, com raios em volta de Thor.
- **Implementação:** segurar J até a carga ficar dourada e apertar Espaço.
- **Por que mudou:** Marcelo achou **confuso** misturar o botão de golpe com o de pulo.

### 2. Segurar Espaço para carregar o salto (`6d4d68e`, substituída)
- **Ideia:** um toque no Espaço dá o pulo normal, e segurar até carregar o raio dá o pulo duplo. Também foi aumentado o **controle no ar** (de 0,4 para 0,9), porque Marcelo quer dirigir o pulo depois de sair do chão.
- **Por que mudou:** correndo e pulando, Thor às vezes **agachava para carregar** mesmo com a barra dourada vazia. O pulo normal passou a sair só ao soltar o botão, o que quebrou a fluidez (princípio 1).
- **O que ficou:** o controle no ar de 0,9.

### 3. O raio sai do martelo e o salto flutua (`20deff9`, `fff8681`)
- **Raio no martelo:** Thor salta com o martelo erguido e o raio sai dele até o teto, como se o puxasse. Antes, os arcos giravam em volta do corpo sem uma fonte clara (princípio 2).
- **Flutuação:** o salto mantém a altura, mas dura cerca de 1,6 vez mais no ar. Isso é feito com gravidade reduzida durante o salto, "como se o raio jogasse Thor para cima e o segurasse um pouco no ar". Ajuste: *Flutuação do salto do raio*.
- **Animação do raio refeita:** a primeira versão (linhas finas e fixas) não agradou. A atual é gerada por deslocamento de ponto médio, com galhos, brilho e núcleo branco, e muda de forma a cada poucos quadros para cintilar.

### 4. Golpe no chão: J durante o salto do raio (`fff8681`)
- **Mecânica:** no ar, J faz Thor **parar por uma fração de segundo** (0,25 s) em pose de ataque, com o martelo acima da cabeça seguro pelas duas mãos. Depois ele **mergulha rápido** até o chão. A pancada solta raios pelo piso, clareia a tela e **treme a sala inteira**.
- **Por quê:** dá ao salto do raio um final ofensivo e uma escolha de timing no ar. A pausa serve para comunicar o ataque antes do impacto.
- **Custo:** nenhum além do salto. Ele já está incluído na meia barra dourada, que Marcelo aprovou.
- **Fora do salto do raio**, J no ar continua sendo o golpe comum.
- Ajustes: *Pausa antes do golpe no chão*, *Velocidade do golpe no chão*.

### 5. Salto do raio vira pulo duplo (`2d80d73`, mecânica atual)
- **Mecânica:** Espaço no chão é o pulo normal, **imediato**, como no original. Um **segundo Espaço no ar** faz o salto do raio: gasta **meia barra dourada**, lança Thor o dobro de um pulo normal a partir de onde ele está e mantém a flutuação. Vale **um por pulo**.
- **Por quê:** resolve o problema do item 2. O pulo comum nunca espera nem agacha, e o poder fica num gesto separado e natural (princípio 1).
- **Custo de meia barra:** Marcelo gostou porque permite dois saltos do raio com a barra cheia.
- Ajustes: *Altura do salto do raio*, *Custo do salto do raio*.

### 6. Golpe no chão perto do canto gira a sala (`980852a`)
- **Mecânica:** se a pancada cai a até 24 px de um canto inferior, a sala gira **90°** para o lado daquela parede, com o mesmo raio do golpe carregado.
- **Por quê:** liga o novo golpe à mecânica principal (princípio 4) e cria uma segunda forma de girar, vinda do alto, útil em puzzles.
- **Por que 90° e não 180°:** para não competir com o golpe dourado carregado, que continua sendo o jeito de girar 180°. Isso pode ser revisto.
- Ajuste: *Canto do golpe no chão*.

### 7. Pulo azul quando falta ouro (`6b3ac05`, `3e088d4`)
- **Mecânica:** sem meia barra dourada, o segundo Espaço no ar faz um **pulo fraco** (metade de um pulo normal) que gasta **1/4 da energia azul**, uma vez por pulo. Sem azul também, sai só uma faísca cinza, para mostrar que o botão foi ouvido.
- **Por quê:** antes, o segundo Espaço sem ouro não fazia nada. Isso deixava o controle "morto". O meio-termo dá uma ajuda pequena sem competir com o salto dourado (princípio 3).
- **Visual:** Thor **estica o braço e ergue o martelo**, e um raio azul fino sai de Mjölnir para cima, enfraquecendo enquanto ele sobe. É "o pouco que sobrou no martelo puxando ele para cima", e não um segundo salto em algo invisível (princípio 2). As faíscas do salto dourado também passaram a sair do martelo.
- O pulo azul **não** libera o golpe no chão, que continua exclusivo do salto do raio.
- Ajustes: *Altura do pulo azul no ar*, *Custo do pulo azul no ar*.

### Descartado nesta sessão
- **Tolerância de pulo** (aceitar Espaço um pouco antes de tocar o chão): Marcelo testou e achou que o jogo já se comporta bem, então não foi feita.

## 2026-12-20 · Torre de saltos

Branch `torre-de-saltos`, baseado em `vbmarc/super-salto` (`e8ca651`).

A torre isola os testes de movimento. A câmera acompanha a subida e a queda. O golpe de canto e o mergulho mantêm os efeitos de impacto sem girar a fase. Removemos os controles de giro e mantivemos os ajustes de movimento em armazenamento separado para que a primeira tentativa use a calibração da torre.

Com os valores padrão, o pulo comum alcança 37,5 px com luvas ou 50 px sem elas. Com o segundo impulso azul, os máximos teóricos são 56,25 e 75 px. O salto dourado permite 112,5 e 150 px. Por isso, os vãos de 128 e 130 px exigem tirar as luvas. Mantivemos o impulso no ar disponível depois de largar o martelo, como no branch de origem. Exigir o martelo impediria esses saltos.

As plataformas 5, 7 e 11 garantem pelo menos uma carga de salto dourado ao pousar. Depender da pedra do piso obrigaria o jogador a descer a torre a cada tentativa perdida.

## 2026-12-20 · Plataformas de montanha

Branch `torre-de-saltos`. A subida passa por terra com raízes, pedra exposta e neve. As faces irregulares ficam abaixo do plano de pouso para preservar os saltos calibrados. A arte é gerada uma vez por plataforma com uma semente fixa. Isso mantém o contorno estável e evita redesenhar cada fragmento a cada quadro. As medidas e os ajustes do painel permanecem iguais.

## 2026-12-20 · Uncial Antiqua

Branch `torre-de-saltos`. Os números das plataformas, as inscrições, a altura, a chegada e o título usam Uncial Antiqua. As dicas e os ajustes preservam a fonte de leitura. O HTML inclui a fonte original e a licença SIL OFL 1.1 para funcionar offline e na prévia isolada.
