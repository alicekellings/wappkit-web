/**
 * Spanish copy for the /es/ carnet-photo cluster.
 *
 * Generated from `prototypes/carnet-photo/copy.es.json`; edit that file and re-run
 * the converter rather than changing strings here, otherwise the two drift.
 *
 * Every figure traces back to `lib/photo-specs.ts` (es-dni, status verified). Copy
 * deliberately says nothing about passports or study visas, whose measurements are
 * not checked yet, and promises no acceptance at the office.
 *
 * Slug per page:
 *   /es/tamano-foto-carnet — Medida exacta + herramienta. Es la página principal del clúster.
 *   /es/foto-carnet-espana — Norma oficial + motivos de rechazo. Página de referencia, sin duplicar la tabla de medidas.
 *   /es/foto-carnet-online-gratis — Intención «online / gratis / sin programas». Herramienta obligatoria en la página.
 */

export type CarnetSection = {
  h2: string;
  paras?: string[];
  list?: string[];
  quote?: string;
  note?: string;
};

export type CarnetFaq = { question: string; answer: string };

export type CarnetCopy = {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Whether the crop tool sits on this page or the reader is sent to the main one. */
  tool: boolean;
  specTable?: Array<{ k: string; v: string }>;
  sections: CarnetSection[];
  faq: CarnetFaq[];
  links: Array<{ href: string; text: string }>;
};

export const CARNET_COPY: CarnetCopy[] = [
  {
    "slug": "tamano-foto-carnet",
    "h1": "Tamaño foto carnet: 26 × 32 mm, o 307 × 378 píxeles a 300 dpi",
    "metaTitle": "Tamaño foto carnet: 26×32 mm y 307×378 px (300 dpi)",
    "metaDescription": "La foto del DNI mide 32 × 26 mm con fondo blanco liso. Recórtala a 307 × 378 px, comprueba el fondo y descarga el JPEG a 300 dpi para imprimir en 10 × 15.",
    "intro": "Para el DNI español la foto mide 32 mm de alto por 26 mm de ancho. A 300 dpi eso son 307 × 378 píxeles. Esta página recorta tu imagen a esa proporción exacta, revisa que el fondo sea blanco liso y te devuelve un JPEG listo para imprimir. Todo ocurre en tu navegador: la foto no se sube a ningún sitio.",
    "tool": true,
    "specTable": [
      {
        "k": "Ancho",
        "v": "26 mm"
      },
      {
        "k": "Alto",
        "v": "32 mm"
      },
      {
        "k": "Proporción",
        "v": "26:32 (0,81)"
      },
      {
        "k": "Píxeles a 300 dpi",
        "v": "307 × 378"
      },
      {
        "k": "Fondo",
        "v": "blanco liso y uniforme"
      },
      {
        "k": "Formato de entrega",
        "v": "JPEG con 300 dpi escritos"
      },
      {
        "k": "Orientación",
        "v": "vertical"
      },
      {
        "k": "Copias por hoja 10 × 15",
        "v": "12 (3 × 4)"
      }
    ],
    "sections": [
      {
        "h2": "De dónde sale el 26 × 32",
        "paras": [
          "El Ministerio del Interior lo escribe así en la documentación para tramitar el DNI: «tamaño 32 por 26 milímetros, con fondo uniforme blanco y liso, tomada de frente, con la cabeza totalmente descubierta y sin gafas de cristales oscuros». Primero el alto, después el ancho. Si lo lees al revés te sale una foto apaisada y en la ventanilla no encaja.",
          "Es fácil confundirse porque «foto carnet» se usa para todo. En España conviven varias medidas: 26 × 32 mm para el DNI, 3 × 4 cm en algunas listas consulares de visado de estudios y 35 × 45 mm para visados Schengen. Una foto de 3 × 4 no vale para el DNI aunque en la tienda te la vendan como «tamaño carnet»."
        ]
      },
      {
        "h2": "Píxeles, dpi y por qué el número de la pantalla engaña",
        "paras": [
          "Un archivo no tiene milímetros, tiene píxeles. Los milímetros aparecen al imprimir, y cuántos píxeles caben en un milímetro lo decide el dpi. A 300 dpi, un milímetro son 11,8 píxeles: 26 mm son 307 px y 32 mm son 378 px.",
          "El dpi va escrito dentro del archivo y muchos programas lo ignoran al exportar. Un JPEG de 307 × 378 guardado a 72 dpi se imprime a 108 × 133 mm, cuatro veces la medida pedida. Al contrario, un archivo de 1.200 × 1.476 px a 72 dpi ocupa lo mismo en pantalla que uno de 307 × 378, pero al imprimir pide 42 × 52 cm de papel. Por eso esta página no solo recorta: escribe 300 dpi en la cabecera del JPEG."
        ]
      },
      {
        "h2": "El fondo: blanco liso, no blanco roto",
        "paras": [
          "La norma dice «uniforme blanco y liso». Uniforme quiere decir sin sombras ni degradados. Blanco quiere decir 255, 255, 255, no un gris claro que en pantalla parece blanco. Una pared color hueso o una sábana con arrugas dan un fondo que a simple vista pasa y en la ventanilla no.",
          "El comprobador mide el color de los bordes de la foto, te da el valor medio y cuánto se desvía. Toma la banda superior y los laterales, no la inferior: los hombros siempre tocan el borde de abajo y contarlos como fondo haría fallar cualquier foto válida."
        ]
      },
      {
        "h2": "Cómo hacerla aquí",
        "list": [
          "Sube la foto. Vale una del móvil, siempre que la cara ocupe buena parte del encuadre. También puedes pegarla con Ctrl + V.",
          "Ajusta el recorte. Arrastra para mover y usa la rueda o los botones para acercar. El marco está bloqueado en 26:32, no se puede deformar.",
          "Coloca las dos guías: la de arriba en la coronilla y la de abajo en la barbilla. Sirven para ver si la cabeza queda proporcionada. El Ministerio no publica un porcentaje oficial de cabeza, así que esa medida es orientativa.",
          "Descarga el JPEG y, si lo necesitas, la hoja de 10 × 15 con 12 copias."
        ],
        "note": "La hoja se genera a 1.181 × 1.772 px, que es 10 × 15 cm a 300 dpi, con 2 mm de separación para poder cortar sin comerte el borde de la foto de al lado."
      },
      {
        "h2": "Qué no puede hacer esta página",
        "paras": [
          "No decide si tu foto es «reciente» ni si el gesto es aceptable: eso lo juzga quien te atiende. Tampoco cambia el fondo ni retoca la cara. Si el fondo no es blanco liso, hay que repetir la foto, no arreglarla por software: sustituir el fondo deja un halo gris en el contorno, y ese halo se ve más que el fondo original.",
          "Y no cubre el pasaporte. Se tramita con otra normativa y todavía no hemos verificado su medida, así que preferimos no decir nada antes que dar un número sin comprobar."
        ]
      }
    ],
    "faq": [
      {
        "question": "¿Cuántos píxeles tiene una foto carnet a 300 dpi?",
        "answer": "307 × 378 píxeles. A 600 dpi serían 614 × 756, pero para imprimir en casa 300 dpi es suficiente y el archivo pesa menos."
      },
      {
        "question": "¿Sirve una foto hecha con el móvil?",
        "answer": "Sí, si al recortar la cara no queda pixelada. La página avisa cuando la resolución baja de 220 dpi."
      },
      {
        "question": "¿Vale un fondo gris muy claro?",
        "answer": "No. Tiene que ser blanco liso y uniforme. Si el borde mide 245 en vez de 255, el comprobador lo marca y conviene repetir la foto."
      },
      {
        "question": "¿Puedo salir con gafas?",
        "answer": "Sí, siempre que los ojos se vean con claridad y sin reflejos. Las lentes oscuras solo se admiten por prescripción y uso habitual, por ejemplo en baja visión."
      },
      {
        "question": "¿Puedo llevar pañuelo, hiyab o turbante?",
        "answer": "Sí, por motivos religiosos o médicos. La cara tiene que quedar descubierta de la frente al mentón, sin tela ni pelo que tape los ojos, la nariz o la boca."
      },
      {
        "question": "¿Se sube mi foto a un servidor?",
        "answer": "No. El recorte, la comprobación y la exportación se hacen en tu navegador. Si cortas la conexión después de cargar la página, sigue funcionando."
      },
      {
        "question": "¿Cuesta algo?",
        "answer": "No. Sin registro, sin marca de agua y sin límite de descargas."
      }
    ],
    "links": [
      {
        "href": "/es/foto-carnet-espana",
        "text": "Los requisitos oficiales del DNI, con el texto del Ministerio"
      },
      {
        "href": "/es/foto-carnet-online-gratis",
        "text": "Hacerla desde el móvil, sin programas"
      }
    ]
  },
  {
    "slug": "foto-carnet-espana",
    "h1": "Foto carnet DNI: qué exige la norma y por qué te la rechazan",
    "metaTitle": "Foto carnet DNI: requisitos oficiales y por qué la rechazan",
    "metaDescription": "Los siete requisitos de la foto del DNI según el Ministerio del Interior, con el texto oficial, y los fallos que invalidan una foto correcta al imprimirla.",
    "intro": "La foto del DNI no se juzga por lo bonita que sea, sino por siete condiciones que están escritas. Aquí están las siete, el texto oficial del que salen y los fallos que hacen que una foto correcta en el móvil llegue mal al papel.",
    "tool": false,
    "sections": [
      {
        "h2": "El texto oficial",
        "quote": "Una fotografía reciente del rostro de la persona solicitante en color, tamaño 32 por 26 milímetros, con fondo uniforme blanco y liso, tomada de frente, con la cabeza totalmente descubierta y sin gafas de cristales oscuros o cualquier otra prenda que pueda impedir o dificultar la identificación de la persona.",
        "note": "Consultado el 27 de noviembre de 2026 en interior.gob.es, en el apartado de documentación necesaria para tramitar el DNI. La norma puede cambiar: si vas a imprimir muchas copias, vuelve a leer el original antes."
      },
      {
        "h2": "Las siete condiciones, una por una",
        "list": [
          "Reciente. La norma no publica una fecha límite. En la práctica se rechaza una foto que no corresponde al aspecto actual: distinto pelo, distinto peso, años de diferencia.",
          "En color. Blanco y negro no vale, aunque la foto sea nítida.",
          "32 × 26 mm. Alto por ancho. Al revés no encaja en la ficha.",
          "Fondo uniforme, blanco y liso. Sin sombras, sin cortinas, sin pared beige, sin degradado.",
          "De frente. Mirando a cámara. Ni perfil ni tres cuartos.",
          "Cabeza totalmente descubierta. Sin gorra, sin capucha, sin flequillo que tape los ojos.",
          "Sin gafas de cristales oscuros ni prendas que dificulten identificarte."
        ]
      },
      {
        "h2": "Los cinco fallos que más se ven",
        "list": [
          "Fondo con sombra. El más común: la foto se hace en casa contra una pared y la luz de una ventana deja un lado gris.",
          "Impresión escalada. El archivo mide bien, pero al imprimir se elige «ajustar al marco» y la foto sale unos milímetros más pequeña o más grande. El papel es correcto y la medida no.",
          "Proporción cambiada. Se estira la imagen para que entre en un marco cuadrado y la cara sale ancha.",
          "Pelo o gafas que ocultan la mirada. La norma pide que la cara sea identificable; un mechón sobre un ojo lo impide.",
          "Foto antigua reutilizada. Sirve para el carné de la biblioteca, no para identificar a alguien que ha cambiado."
        ],
        "note": "El primero lo mide esta web antes de imprimir. El segundo y el tercero se evitan eligiendo «tamaño real» al imprimir y recortando sin deformar. Los dos últimos solo los ves tú."
      },
      {
        "h2": "Dónde hacerla",
        "paras": [
          "Tres opciones razonables. La diferencia no es la calidad, es cuánto tiempo y dinero quieres invertir."
        ],
        "list": [
          "Estudio de fotografía. Una visita, cinco minutos, cobran por copias. Si tienes prisa o no quieres pensar en medidas, es la opción con menos riesgo.",
          "Farmacias y quioscos con servicio de fotos. Suelen tener la plantilla del DNI cargada. Resultado parecido, precio parecido.",
          "En casa. Gratis, pero el recorte, el fondo y el dpi de la impresión dependen de ti. Es lo que hace esta web."
        ],
        "note": "Si eliges casa, imprime en papel fotográfico de 10 × 15 y mide el resultado con una regla. No te fíes de la vista: 2 mm de diferencia no se notan a ojo y sí en la ficha."
      },
      {
        "h2": "Antes de ir a la cita",
        "list": [
          "La foto mide 32 mm de alto y 26 de ancho, comprobado con regla sobre el papel.",
          "El fondo es blanco y no tiene sombra en ningún borde.",
          "Se te ven los dos ojos, sin reflejos ni cristales oscuros.",
          "No llevas nada en la cabeza salvo por motivo religioso o médico, y en ese caso la cara está descubierta.",
          "Llevas más de una copia. Si una se dobla o se mancha, tienes recambio."
        ]
      }
    ],
    "faq": [
      {
        "question": "¿Cuántas fotos hay que llevar?",
        "answer": "La norma pide una. Lleva dos: cuesta menos que volver a pedir cita por una foto doblada."
      },
      {
        "question": "¿Vale una foto en blanco y negro?",
        "answer": "No. El texto oficial dice «en color»."
      },
      {
        "question": "¿Puedo llevar gafas de ver?",
        "answer": "Sí, siempre que los ojos se vean con claridad. Lo que se prohíbe son los cristales oscuros y cualquier prenda que dificulte la identificación."
      },
      {
        "question": "¿Y si llevo velo por motivos religiosos?",
        "answer": "Se admite. La condición es que la cara quede descubierta de la frente al mentón."
      },
      {
        "question": "¿Tiene que ser de estudio?",
        "answer": "No. Cualquier foto que cumpla las siete condiciones sirve, la haya hecho un fotógrafo o se haya tomado con el móvil."
      },
      {
        "question": "¿Caduca la foto?",
        "answer": "No hay plazo publicado. La palabra que usa la norma es «reciente», y eso se interpreta por el parecido con la persona, no por una fecha en el reverso."
      }
    ],
    "links": [
      {
        "href": "/es/tamano-foto-carnet",
        "text": "Recortar la foto a 26 × 32 mm y descargarla"
      },
      {
        "href": "/es/foto-carnet-online-gratis",
        "text": "Hacerla con el móvil, paso a paso"
      }
    ]
  },
  {
    "slug": "foto-carnet-online-gratis",
    "h1": "Foto carnet online gratis: del móvil al papel, sin programas",
    "metaTitle": "Foto carnet online gratis: hazla desde el móvil",
    "metaDescription": "Recorta tu foto a 26 × 32 mm con fondo blanco comprobado y 300 dpi. Descarga la hoja de 10 × 15 lista para imprimir. Gratis, sin registro y sin subir la imagen.",
    "intro": "No hace falta Photoshop ni ir a un estudio. Con una foto del móvil y este recorte a 26 × 32 mm tienes la foto del DNI lista para imprimir. El archivo no sale de tu dispositivo en ningún momento.",
    "tool": true,
    "sections": [
      {
        "h2": "Tres pasos, ningún registro",
        "list": [
          "Sube o pega la foto. Se abre en el marco de recorte al instante.",
          "Mueve y acerca hasta que la cara quede centrada y las guías caigan en la coronilla y la barbilla.",
          "Descarga el JPEG o la hoja de 10 × 15 con 12 copias."
        ],
        "note": "No hay cuenta, no hay marca de agua y no hay límite de descargas. Si el resultado no te convence, vuelves a mover el recorte sin empezar de cero."
      },
      {
        "h2": "Por qué no basta con cambiar el tamaño",
        "paras": [
          "Redimensionar y recortar no son lo mismo. Si coges una foto de 1080 × 1920 y la estiras hasta 307 × 378, la cara se ensancha: la proporción original era 9:16 y la del DNI es 26:32. Lo que hay que hacer es recortar, es decir, elegir qué parte de la imagen entra en el marco, no comprimir la imagen entera.",
          "Por eso el marco de esta página está bloqueado en 26:32. Puedes moverlo y acercarlo, pero no deformarlo. Un botón de «redimensionar» te habría dado un archivo con el tamaño correcto y la cara mal."
        ]
      },
      {
        "h2": "El error que estropea la medida: «ajustar al marco»",
        "paras": [
          "Casi todos los programas de impresión traen marcada por defecto la opción de ajustar la imagen al papel. Con una hoja de 10 × 15 y doce fotos, ese ajuste cambia la escala unos milímetros, y milímetros es justo lo que no sobra.",
          "Al imprimir la hoja, elige «tamaño real» o «100 %», sin escalar. Después mide una foto con regla: 32 mm de alto, 26 de ancho. Si mides 30, has imprimido con ajuste."
        ]
      },
      {
        "h2": "Si la foto es de móvil, ¿tiene calidad suficiente?",
        "paras": [
          "Un móvil de los últimos años da 3.000 píxeles de lado largo o más. Recortado a la cara, sobra resolución. El problema aparece con fotos antiguas, capturas de pantalla o imágenes que pasaron por WhatsApp y perdieron detalle al recomprimirse.",
          "La página te avisa con tres niveles: por debajo de 220 dpi la foto se va a ver blanda, entre 220 y 297 se imprime pero justo, y de 297 en adelante no hay pérdida. La medida de salida es siempre 26 × 32 mm: si el recorte no llega a 307 × 378 píxeles, el archivo se escala hasta ese tamaño para que el papel salga a la medida. Escalar no añade detalle, así que si el aviso sale en rojo, lo que toca es repetir la foto con más luz y más cerca."
        ]
      },
      {
        "h2": "Qué pasa con tu foto",
        "paras": [
          "Nada. El recorte, la comprobación del fondo y la exportación se ejecutan en tu navegador. No hay subida, no hay almacenamiento y no queda registro de que la hayas usado. Puedes comprobarlo: abre las herramientas de desarrollo del navegador, mira la pestaña de red y verás que ningún envío lleva la imagen."
        ]
      }
    ],
    "faq": [
      {
        "question": "¿Es realmente gratis?",
        "answer": "Sí. Sin marca de agua, sin registro y sin cobro al descargar. No hay versión «premium» con la descarga bloqueada."
      },
      {
        "question": "¿Puedo usarla para el pasaporte?",
        "answer": "No. El pasaporte se tramita con otra normativa y su medida no la tenemos verificada, así que no damos un número. Para el DNI sí sirve."
      },
      {
        "question": "¿Funciona en el móvil?",
        "answer": "Sí. El recorte se mueve con el dedo y se acerca con dos dedos, igual que en el ordenador."
      },
      {
        "question": "¿Puedo imprimir en casa?",
        "answer": "Sí, en papel fotográfico de 10 × 15 al 100 %, sin ajustar al marco. Después mide con regla: 32 mm de alto."
      },
      {
        "question": "¿Cuántas fotos salen en una hoja?",
        "answer": "Doce, en una cuadrícula de 3 × 4, con 2 mm entre ellas para cortar."
      }
    ],
    "links": [
      {
        "href": "/es/tamano-foto-carnet",
        "text": "La medida oficial y la herramienta de recorte"
      },
      {
        "href": "/es/foto-carnet-espana",
        "text": "Los requisitos del DNI explicados con el texto oficial"
      }
    ]
  }
];

export function getCarnetCopy(slug: string): CarnetCopy | undefined {
  return CARNET_COPY.find((page) => page.slug === slug);
}
