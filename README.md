# 🍽️ Ecossistema Distribuído — Restaurante Microfrontends

Este repositório implementa uma arquitetura de **Micro Frontends** utilizando o **Webpack 5 Module Federation** para simular um cenário real de desenvolvimento distribuído, modular e altamente scalável utilizando **React**.

## 🏗️ 1. Estrutura e Arquitetura do Sistema

O projeto foi desenvolvido adotando o modelo de **Monorepo**, sendo dividido em três aplicações completamente isoladas, com servidores de desenvolvimento independentes que cooperam em tempo de execução (*Run-Time Integration*):

* **`container/` (Porta 3000):** A aplicação principal e orquestradora. Ela renderiza o esqueleto do site (Header/Layout) e consome de forma assíncrona os componentes remotos.
* **`micro-cardapio/` (Porta 3001):** Microfrontend produtor especialista em renderizar o menu executivo de pratos com nomes, descrições, preços e gatilho de ação.
* **`micro-pedido/` (Porta 3002):** Microfrontend produtor especialista em gerenciar o estado reativo do carrinho de compras e consolidação dos valores.

---

## ⚡ 2. Mecanismo de Comunicação entre os Micros

Para manter o **desacoplamento estrito** e evitar que uma falha em um bloco trave os demais módulos, a comunicação foi implementada utilizando a API nativa de **Custom Events do navegador (`window.dispatchEvent`)**, eliminando dependências de estados globais armazenados em bibliotecas centralizadas ou acoplamentos em tempo de build.

* **Fluxo de Dados:**
    1. O usuário clica em **"Adicionar"** em um prato dentro do componente exposto pelo `micro-cardapio`.
    2. O `micro-cardapio` encapsula os dados estruturados do prato e dispara o evento global `'ADICIONAR_PRATO'`.
    3. O `micro-pedido`, por meio de um ouvinte (`window.addEventListener`) registrado dentro do ciclo de vida do React (`useEffect`), intercepta o payload do evento de forma assíncrona e atualiza o estado local reativo do carrinho.

---

## ⚠️ 3. IMPORTANTE: O Segredo dos Terminais Separados

Como estamos lidando com **três servidores web independentes** que precisam rodar ao mesmo tempo na rede local, **não é possível rodar o projeto usando apenas um único terminal**. 

Quando executamos o comando de inicialização, o Webpack "prende" aquele terminal para manter o servidor vivo e monitorar o código. Se tentarmos digitar novos comandos no mesmo lugar, eles serão ignorados. Por isso, precisamos de **três abas de terminais abertas em paralelo** no VS Code.

### 🛠️ Como Adicionar as Abas de Terminal no VS Code:
1. Abra o painel do terminal na parte inferior do seu VS Code.
2. Olhe para o **canto superior direito do painel do terminal** (perto de onde diz "powershell" ou "node").
3. Você verá um ícone de **`+` (Sinal de Mais / Criar Novo Terminal)**.
4. **Clique no botão `+` duas vezes**. Você notará que no painel lateral direito surgirão três abas listadas (ex: `1: powershell`, `2: powershell`, `3: powershell`).

---

## 🛠️ 4. Como Rodar Cada Microfrontend

Com as três abas de terminais prontas, siga os passos abaixo para instalar e inicializar o ecossistema.

### Passo 1: Instalar as dependências de cada módulo
Você pode usar um único terminal apenas para instalar os pacotes, navegando pelas pastas. Execute:
```bash
# Entre e instale no Container
cd container && npm install

# Entre e instale no Cardápio
cd ../micro-cardapio && npm install

# Entre e instale no Pedido
cd ../micro-pedido && npm install