# Mecha Fighter

Baixe o projeto e abra `index.html` no navegador. Não há dependências externas. Para servir localmente, execute `python3 -m http.server 8000` e abra http://localhost:8000.

## Caçada

A extração automática ocorre em 90 segundos. Use WASD ou o analógico esquerdo. Espaço ou o botão à direita ativa o booster na última direção de movimento. Os quatro canhões disparam sozinhos. O círculo azul marca a visão da cabeça e o tracejado laranja marca a atração do coletor.

Cada mundo tem um chefe em posição fixa. A seta e a distância no visor indicam o caminho. O círculo vermelho marca o território do chefe. Saia das áreas de impacto antes do ataque. Você pode farmar até a extração ou derrotar o chefe para encerrar a caçada e liberar o próximo mundo. Os mundos liberados podem ser revisitados. Mesmo em caso de destruição, você conserva as partes coletadas. O hangar restaura a blindagem. O progresso fica no armazenamento local do navegador.

## Hangar

Venda as partes orgânicas. Cada caixa custa 50 créditos e entrega uma peça de nível II (80%) ou III (20%). Vórtex fornece braços e ombros. Nadir fornece os demais componentes. Selecione um encaixe para consultar o estoque e comparar os totais. As pernas contam no peso total e o tronco gera energia. Toda peça contribui para a blindagem.

## Desenvolvimento

O renderizador projeta vértices 3D em Canvas 2D com câmera ortográfica. Execute `node check.cjs` para simular cinco caçadas iniciais, a extração e os três chefes e testar o hangar e o booster com uma sequência determinística. O teste usa uma interface simulada e não valida a imagem ou o toque.

A segunda etapa prevê caixas de chips de habilidades, processador com células danificadas reparáveis, poliminós giráveis em 90 graus e efeitos por contato.
