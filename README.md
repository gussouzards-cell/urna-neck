# Mini Pekka - Urna Eletrônica

Sistema de votação eletrônica desenvolvido para a Feira de Empreendedorismo do Colégio Neck. Interface inspirada nas urnas eletrônicas governamentais brasileiras.

## 📋 Funcionalidades

- **Identificação Completa**: Nome completo e data de nascimento
- **Teclado Numérico**: Interface similar às urnas governamentais
- **Votação por Número**: Cada moeda possui um número de 2 dígitos
- **Voto em Branco**: Opção para votar em branco (00)
- **Confirmação de Voto**: Tela de confirmação antes de registrar
- **Auditoria Completa**: Visualização de resultados, estatísticas e moeda vencedora
- **Armazenamento Local**: Votos salvos no navegador (localStorage)

## 🌍 Moedas Disponíveis

Cada moeda possui um número de 2 dígitos para votação:

- **01** - Real Brasileiro (BRL) 🇧🇷
- **02** - Dólar Americano (USD) 🇺🇸
- **03** - Euro (EUR) 🇪🇺
- **04** - Libra Esterlina (GBP) 🇬🇧
- **05** - Iene Japonês (JPY) 🇯🇵
- **06** - Yuan Chinês (CNY) 🇨🇳
- **07** - Franco Suíço (CHF) 🇨🇭
- **08** - Dólar Canadense (CAD) 🇨🇦
- **09** - Dólar Australiano (AUD) 🇦🇺
- **10** - Rublo Russo (RUB) 🇷🇺
- **11** - Peso Mexicano (MXN) 🇲🇽
- **12** - Rupia Indiana (INR) 🇮🇳
- **13** - Won Sul-Coreano (KRW) 🇰🇷
- **14** - Rand Sul-Africano (ZAR) 🇿🇦
- **15** - Peso Argentino (ARS) 🇦🇷
- **16** - Dólar Neozelandês (NZD) 🇳🇿
- **17** - Dólar de Singapura (SGD) 🇸🇬
- **18** - Dólar de Hong Kong (HKD) 🇭🇰
- **19** - Coroa Sueca (SEK) 🇸🇪
- **20** - Coroa Norueguesa (NOK) 🇳🇴
- **00** - Voto em Branco ⚪

## 🚀 Como Usar

1. **Identificação**: 
   - Digite seu nome completo
   - Selecione sua data de nascimento
   - Clique em CONFIRMAR

2. **Votação**:
   - Digite o número de 2 dígitos da moeda desejada usando o teclado
   - Ou digite **00** para votar em branco
   - Pressione **CONFIRMA** para prosseguir
   - Use **CORRIGE** para apagar o número digitado
   - Use **BRANCO** para votar em branco diretamente

3. **Confirmação**:
   - Revise seus dados e o voto selecionado
   - Clique em **CONFIRMAR VOTO** para finalizar
   - Ou clique em **CORRIGE** para alterar

4. **Auditoria**:
   - Acesse a auditoria para ver todos os resultados
   - Visualize estatísticas de votos
   - Veja a moeda vencedora destacada

## ⌨️ Controles

- **Teclado Virtual**: Clique nos números na tela
- **Teclado Físico**: Use os números do teclado (0-9)
- **Enter**: Confirma o voto
- **Backspace/Delete**: Corrige/apaga o número digitado

## 📊 Tela de Auditoria

A tela de auditoria mostra:
- Total de votos registrados
- Quantidade de votos nulos/brancos
- Votos por moeda (ordenados por quantidade)
- Moeda vencedora destacada

## 🛠️ Tecnologias

- HTML5
- CSS3 (design inspirado em urnas governamentais)
- JavaScript (Vanilla JS)
- LocalStorage para persistência de dados

## 📝 Notas

- Os votos são armazenados localmente no navegador
- Para limpar todos os votos, use o botão "LIMPAR VOTOS" na tela de auditoria
- O sistema funciona offline após o carregamento inicial
- A data de nascimento é validada para não ser futura

## 🎨 Design

O sistema foi desenvolvido com uma interface que lembra as urnas eletrônicas brasileiras, incluindo:
- Cores oficiais (azul e branco)
- Teclado numérico grande e fácil de usar
- Display de números grande e legível
- Botões de ação destacados (CONFIRMA, CORRIGE, BRANCO)

---

Desenvolvido para o Colégio Neck - Feira de Empreendedorismo
