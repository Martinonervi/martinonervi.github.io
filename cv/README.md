# CV

`cv.html` es la fuente del CV: una columna, sin tablas, para que los ATS lo lean en orden.

- **Versión pública** (sin teléfono): `Martino_Nervi_CV.pdf`. Es la que va en el sitio como `public/cv.pdf`.
- **Versión privada** (con teléfono): `privado/`, ignorada por git. Solo para mandar por mail.

Para regenerar los PDF después de editar `cv.html`:

```bash
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
python3 -c "import pathlib; s=pathlib.Path('cv/cv.html').read_text(); pathlib.Path('cv/privado').mkdir(exist_ok=True); pathlib.Path('cv/privado/cv-privado.html').write_text(s.replace('<!--TELEFONO-->',' · TU TELÉFONO').replace('../public/','../../public/'))"
"$C" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD/cv/Martino_Nervi_CV.pdf" "file://$PWD/cv/cv.html"
"$C" --headless=new --no-pdf-header-footer --print-to-pdf="$PWD/cv/privado/Martino_Nervi_CV.pdf" "file://$PWD/cv/privado/cv-privado.html"
```

Para probar que un ATS lo lee en orden: `pdftotext cv/Martino_Nervi_CV.pdf -`.
