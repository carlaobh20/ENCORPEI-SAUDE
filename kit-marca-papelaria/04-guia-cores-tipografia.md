# Encorpei Saúde — Guia Rápido de Marca & Especificação Gráfica

## 1. Símbolo Oficial
- **Nome do emblema:** Coroa Vital 360° (`#09`)
- **Conceito:** Coração esculpido em transição cromática do Ouro Champagne escovado (esquerda) para o cristal Azul Gelo (direita), abraçado pelo anel orbital dourado da família Encorpei e cortado pelo pulso fisiológico ascendente de ECG.
- **Arquivos em `01-logos/`:**
  - `coroa-vital-360-master-1024.jpg` / `.png` (alta resolução para gráfica, apresentações e redes sociais)
  - `coroa-vital-360-app-icon-512.png` (App Store / Google Play / Apple Touch Icon)
  - `coroa-vital-360-icon-192.png` (Android / PWA)
  - `coroa-vital-360-favicon-64.png` (Favicon de navegador)
  - `encorpei-saude-wordmark-dark.svg` e `encorpei-saude-wordmark-light.svg` (vetores puros escaláveis)

---

## 2. Paleta Oficial (Midnight Navy + Azul Gelo + Ouro Champagne)

### Modo Escuro (Principal / Digital / Papelaria Foil)
| Token | Nome | HEX | RGB | Uso |
|---|---|---|---|---|
| `--bg-deep` | Midnight Navy | `#0B121B` | `11, 18, 27` | Fundo principal, pasta, cartão navy, caixa H9 |
| `--bg-mid` | Deep Slate | `#0F1926` | `15, 25, 38` | Gradiente de fundo e profundidade |
| `--surface` | Slate Card | `#111C29` | `17, 28, 41` | Cards elevados e painéis do aplicativo |
| `--text-primary` | Pure Glacier White | `#F5F8FC` | `245, 248, 252` | Palavra **Encorpei**, títulos e leitura principal |
| `--ice` | Azul Gelo | `#A7C7DC` | `167, 199, 220` | Links, métricas clínicas, forro do envelope DL |
| `--gold` | Ouro Champagne | `#E6C478` | `230, 196, 120` | CTAs, filetes superiores, hot-stamping e destaques |
| `--gold-light` | Champagne Claro | `#F7E5B4` | `247, 229, 180` | Brilho especular superior de cards e botões |

### Modo Claro (Impressão / Papel Branco / App Claro)
| Token | Nome | HEX | Uso |
|---|---|---|---|
| `--bg-deep` | Porcelana Glaciar | `#F4F7FA` | Fundo claro do sistema |
| `--surface` | Branco Puro | `#FFFFFF` | Papel timbrado A4, receituário, cards claros |
| `--text-primary` | Navy Profundo | `#0E1824` | Palavra **Encorpei** e texto impresso |
| `--ice` | Azul Aço Clínico | `#2F6489` | Links, subtítulos e métricas sobre papel claro |
| `--gold` | Ouro Acetinado | `#AD822D` | Acentos e degradê sobre fundo branco |

### Degradê Assinatura na Palavra **Saúde**
- **Sobre fundo escuro (Midnight Navy):**
  `linear-gradient(90deg, #F5DF9E 0%, #E6C478 28%, #DCDFD8 52%, #B3D1E4 76%, #9AC0DA 100%)`
- **Sobre fundo claro / papel branco:**
  `linear-gradient(90deg, #B58932 0%, #C99D44 28%, #7C95A4 56%, #2F6489 100%)`
- **Botão CTA Ouro Escovado:**
  `linear-gradient(90deg, #F3DC9F 0%, #DFBC71 52%, #CCA14D 100%)` (texto `#0B121B`)

---

## 3. Tipografia Oficial
- **Display / Marca / Títulos:** `Plus Jakarta Sans` (pesos `700` e `800`, tracking `-0.025em` a `-0.04em`)
- **Corpo / Prontuários / UI:** `Inter` (pesos `400`, `500`, `600`, `700`, sempre com `font-variant-numeric: tabular-nums` em números clínicos)

---

## 4. Especificação Técnica para Gráfica (Papelaria Física)
1. **Cartão de Visita Executivo (`90 × 50 mm`):**
   - *Edição Midnight Navy:* Papel Color Plus Los Angeles / Algodão Midnight Navy **600g** empastado, borda lateral pintada em Ouro Champagne, Hot-Stamping Ouro Champagne + Verniz Localizado / Serigrafia Azul Gelo.
   - *Edição Claro:* Papel Algodão Off-White **400g–600g** com baixo relevo seco + foil ouro.
2. **Papel Timbrado A4 & Receituário (`210 × 297 mm`):**
   - Papel Verge / Algodão Off-White **120g** (compatível com impressora laser de consultório).
3. **Pasta Executiva (`22 × 31 cm` fechada com bolsa interna):**
   - Papel Triplex **350g** com laminação BOPP Fosco toque aveludado (Soft-Touch) em Midnight Navy `#0B121B` + Hot-Stamping Ouro Champagne na Coroa Vital 360°.
4. **Envelope Ofício DL (`220 × 110 mm`) & Saco A4 (`240 × 340 mm`):**
   - DL em papel Midnight Navy 180g com forro interno liso Azul Gelo `#A7C7DC`.
   - Saco A4 em papel Off-White 180g com faixa superior Navy + filete Ouro→Azul.
5. **Caixa Rígida da Pulseira H9/H59:**
   - Cartonagem rígida 2 mm revestida em papel linho fosco Midnight Navy `#0B121B`, berço interno em veludo navy e Coroa Vital 360° em relevo metálico na tampa.
