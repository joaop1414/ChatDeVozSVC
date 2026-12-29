# Chat de Voz SVC

Site estático para conectar o navegador ao Simple Voice Chat de um servidor Minecraft.

## Como usar

1. Abra [Chat de Voz SVC](https://joaop1414.github.io/ChatDeVozSVC/).
2. No Minecraft, use `/vozweb status` para obter o endereço HTTPS público da API do servidor.
3. Cole esse endereço no campo **Endereço público da API do servidor**.
4. Clique em **Gerar código** e depois em **Copiar comando**.
5. Cole no chat do Minecraft o comando `/vozweb conectar CÓDIGO`.
6. Após a confirmação, permita o microfone e conecte o áudio.

O código é criado pelo plugin, expira após alguns minutos e só pode ser utilizado uma vez. O nome e o UUID do jogador são obtidos pelo servidor quando o comando é executado.

## Hospedagem

O projeto é compatível com GitHub Pages. Em **Settings → Pages**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.

## Requisitos do servidor

- SVC-Web-Bridge instalado em Paper/Purpur.
- Simple Voice Chat instalado no servidor.
- API HTTP pública em HTTPS e WebSocket de áudio público em WSS.
- A API precisa permitir CORS para a origem do GitHub Pages.
