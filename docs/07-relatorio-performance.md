# Relatório de Performance — JMeter

**Ferramenta:** Apache JMeter 5.6.3  
**Script:** `jmeter/webcom-performance.jmx`  
**Data:** 19/12/2026  
**Alvo:** https://automationexercise.com/

## Configuração

| Parâmetro | Valor |
|---|---|
| Threads | 20 |
| Ramp-up | 10 s |
| Loops | 20 |
| Samplers | GET `/`, GET `/products`, GET `/api/productsList` |
| Total planejado | 20 × 20 × 3 = **1.200 requisições HTTP** |

## Resultado da execução

| Indicador | Valor |
|---|---|
| Amostras | 1.200 |
| Sucesso | 1.146 |
| Erros | 54 |
| Taxa de erro | 4,50% |
| Throughput | 15,05 req/s |
| Tempo médio | 1.143 ms |
| Mediana | 1.198 ms |
| Tempo mínimo | 259 ms |
| Tempo máximo | 2.324 ms |
| Percentil 90 | 1.598 ms |
| Percentil 95 | 1.730 ms |
| Percentil 99 | 1.981 ms |
| Duração | 1 min 20 s |

Todos os 54 erros foram **HTTP 503 Service Unavailable**.

## Resultado por endpoint

| Endpoint | Amostras | Erros | Taxa de erro | Tempo médio |
|---|---|---|---|---|
| GET `/` | 400 | 23 | 5,75% | 1.085 ms |
| GET `/products` | 400 | 18 | 4,50% | 1.099 ms |
| GET `/api/productsList` | 400 | 13 | 3,25% | 1.245 ms |

## Leitura de QA

A carga de 1.200 requisições foi concluída, o que atende ao diferencial da atividade. O tempo médio acima de 1,1 s e a ocorrência de 503 sob 20 usuários simultâneos indicam instabilidade do ambiente público sob concorrência leve.

Para um e-commerce em produção, 4,50% de indisponibilidade nessa carga seria inaceitável. Como o alvo é um site compartilhado de prática, o resultado registra fragilidade sob concorrência e reforça o parecer de não liberação.

## Como repetir

```bash
jmeter -n -t jmeter/webcom-performance.jmx -l jmeter/results/webcom-summary.jtl -e -o jmeter/results/report
```
