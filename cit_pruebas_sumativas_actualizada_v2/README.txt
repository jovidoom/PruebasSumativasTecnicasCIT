CIT - Plataforma de Pruebas Sumativas Técnicas

Navegación:
Trimestre -> Carrera -> Nivel -> Sección (si aplica) -> Subárea -> Prueba

Archivos principales:
- index.html: I Trimestre
- index-II.html: copia preparada para II Trimestre
- index-III.html: copia preparada para III Trimestre
- js/app.js: navegación e interacción
- js/exam-config.js: carreras, niveles, secciones, subáreas y URLs
- img/logo-cit.png: escudo institucional
- img/favicon.png: favicon

TRIMESTRES
-----------
Los tres enlaces ya están configurados. Para adaptar cada trimestre:
1. Abra la copia correspondiente (index-II.html o index-III.html).
2. Ajuste js/exam-config.js o cree una configuración específica para ese trimestre.
3. Coloque las URLs de los formularios correspondientes.

SECCIONES
---------
Diseño Gráfico y Multimedia:
- Décimo: 10-A y 10-D

Ciberseguridad:
- Décimo: 10-A y 10-B
- Undécimo: 11-A y 11-C

DUODÉCIMO
---------
No se incluye en esta interfaz.

IMPORTANTE SOBRE SEGURIDAD
--------------------------
Las URLs dentro de JavaScript del lado del cliente no son secretos: el navegador
puede descargarlas. Separarlas del HTML mejora la organización y administración,
pero para proteger realmente el acceso se necesita backend/autorización.
