# MyRoof

> Plataforma pessoal para acompanhar toda a jornada do imóvel, desde a compra na planta até a mudança e a gestão da casa no dia a dia.

## Visão Geral

O MyRoof será um sistema centralizador para gestão completa do imóvel, permitindo acompanhar:

- Compra do imóvel
- Financiamento
- Parcelas da construtora
- FGTS
- Subsídios
- Evolução da obra
- Entrega das chaves
- Documentação
- Móveis e decoração
- Condomínio
- Contas da casa
- Manutenções
- Patrimônio

O objetivo é que o proprietário tenha uma visão financeira e operacional completa do imóvel em um único lugar.

---

# MVP

## Dashboard

### Indicadores

- Valor do imóvel
- Valor financiado
- Valor pago à construtora
- Saldo restante
- Valor total já investido
- Percentual pago do imóvel
- Data prevista de entrega
- Tempo restante para entrega

### Cards

- Próxima parcela da construtora
- Próxima parcela do financiamento
- Última movimentação financeira
- Gastos do mês
- Gastos totais com o imóvel

---

# Módulo Imóvel

## Cadastro do imóvel

### Dados básicos

- Nome do imóvel
- Empreendimento
- Construtora
- Torre
- Unidade
- Endereço
- Área útil
- Número de quartos
- Número de vagas

### Valores

- Valor do imóvel
- Valor financiado
- Valor de entrada
- Valor do FGTS utilizado
- Valor do subsídio
- Banco financiador

---

# Módulo Obra

## Acompanhamento da construção

### Percentual de obra

- Fundação
- Estrutura
- Alvenaria
- Acabamento
- Entrega

### Timeline

- Assinatura do contrato
- Aprovação financiamento
- Início da obra
- Entrega das chaves
- Registro do imóvel

### Upload de fotos

- Fotos mensais
- Fotos da visita à obra

---

# Módulo Financeiro

## Parcelas da Construtora

### Controle

- Valor original
- Valor corrigido pelo INCC
- Data de vencimento
- Data de pagamento
- Status

### Indicadores

- Total pago
- Total pendente
- Correção acumulada

---

## Financiamento

### Dados

- Banco
- Sistema (SAC ou Price)
- Prazo
- Taxa de juros
- Valor financiado

### Parcelas

- Número da parcela
- Amortização
- Juros
- Seguro
- Taxas
- Saldo devedor

### Gráficos

- Evolução da dívida
- Amortização x Juros
- Projeção de quitação

---

## FGTS

### Controle

- Valor utilizado
- Data de utilização
- Extratos
- Simulações futuras

---

## Subsídio

### Controle

- Programa habitacional
- Faixa
- Valor recebido

---

# Módulo Custos da Casa

## Contas Mensais

### Água

- Valor
- Consumo
- Histórico

### Energia

- Valor
- Consumo
- Histórico

### Internet

- Operadora
- Valor

### Gás

- Valor

### IPTU

- Parcelas
- Histórico

### Seguro residencial

- Vigência
- Valor

---

# Módulo Condomínio

## Controle

### Taxa condominial

- Valor
- Data de vencimento
- Pagamento

### Fundo de reserva

- Histórico

### Assembleias

- Data
- Ata
- Decisões

### Ocorrências

- Reclamações
- Solicitações

---

# Módulo Documentos

## Organização documental

### Contratos

- Compra e venda
- Financiamento

### Arquivos

- PDF
- Imagens
- Comprovantes

### Categorias

- Imóvel
- Banco
- Construtora
- Condomínio

---

# Módulo Móveis

## Planejamento

### Ambiente

- Sala
- Cozinha
- Quarto Casal
- Quarto 02
- Banheiro
- Área de serviço

### Item

- Nome
- Categoria
- Loja
- Link
- Valor planejado
- Valor pago

### Status

- Desejado
- Orçado
- Comprado
- Entregue
- Instalado

---

# Módulo Mudança

## Checklist

### Pré-entrega

- Vistoria
- Medição dos ambientes
- Contratação de internet

### Pós-entrega

- Instalação de móveis
- Troca de fechadura
- Limpeza

### Mudança

- Embalagem
- Transporte
- Organização

---

# Módulo Patrimônio

## Inventário

### Item

- Nome
- Ambiente
- Valor
- Nota fiscal

### Controle

- Garantia
- Data de compra
- Foto

---

# Módulo Manutenção

## Preventiva

### Itens

- Ar-condicionado
- Chuveiro
- Pintura
- Elétrica
- Hidráulica

### Agendamentos

- Data
- Custo
- Observações

---

# Módulo Metas

## Objetivos

### Exemplos

- Comprar sofá
- Comprar cama queen
- Instalar ar-condicionado
- Quitar financiamento

### Indicadores

- Valor meta
- Valor acumulado
- Percentual concluído

---

# Módulo Relatórios

## Financeiro

- Total investido
- Gastos por categoria
- Gastos mensais
- Evolução patrimonial

## Imóvel

- Histórico da obra
- Histórico financeiro
- Timeline completa

---

# Funcionalidades Premium Futuras

## Integrações

### Bancos

- Open Finance

### Caixa

- Importação de parcelas

### Condomínio

- Superlógica
- CondoConta

### Notificações

- Vencimento de contas
- Parcelas da construtora
- Parcelas do financiamento

---

# Stack Técnica

## Stack

- Nuxt 4
- Vue 3
- TypeScript
- Pinia
- TailwindCSS
- Shadcn Vue
- PostgreSQL

## Infraestrutura

- Docker
- Coolify

---

# Diferencial do MyRoof

O MyRoof não é apenas um controle financeiro.

Ele funciona como um "ERP da sua casa", acompanhando toda a jornada:

1. Compra do imóvel
2. Construção
3. Financiamento
4. Entrega
5. Mudança
6. Mobília
7. Gestão do condomínio
8. Gestão patrimonial
9. Manutenções
10. Evolução do patrimônio ao longo dos anos

Objetivo final: que qualquer pessoa consiga abrir o MyRoof e entender toda a história financeira e operacional do seu imóvel em poucos minutos.