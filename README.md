# Upscale de imagens

Amplia imagens em 2×, 4×, 8× ou 16× com o modelo Real-ESRGAN, direto no navegador (ONNX Runtime Web). Não há servidor e a imagem não é enviada para lugar nenhum.

## Publicar no GitHub Pages
```bash
git init
git add .
git commit -m "Upscale no navegador"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/upscale.git
git push -u origin main
```
No repositório: **Settings → Pages → Deploy from a branch → main / (root)**.

## Observações
- Usa a placa de vídeo (WebGPU) quando disponível; senão, o processador, que é bem mais lento.
- Saída limitada a 64 megapixels. Celulares podem suportar menos.
- Precisa ser aberto por um site (não funciona com duplo clique no arquivo).

## Créditos
Modelo Real-ESRGAN, de Xintao Wang e colaboradores. Licença em `model/LICENSE-Real-ESRGAN`.
