import { useState } from 'react'
import jsPDF from 'jspdf'
import './App.css'

function App() {

  const [activeTab, setActiveTab] = useState('bienvenido')
  const [reference, setReference] = useState(null)

  const student = {
    matricula: 'A20230045',
    nombre: 'DIEGO GUADARRAMA ROSALES',
    correo: 'A20230045@toluca.tecnm.mx',
    carrera: 'INGENIERÍA EN SISTEMAS COMPUTACIONALES',
    semestre: 9,
  }

  const generateReference = () => {

    const randomNumber = Math.floor(
      1000000000 + Math.random() * 9000000000
    )

    const voucher = {
      number: randomNumber,
      amount: 1850.00,
      concept: 'REINSCRIPCIÓN',
      expiration: '15/10/2026',
    }

    setReference(voucher)

    generatePDF(voucher)
  }


  const generatePDF = (voucher) => {

    const doc = new jsPDF()

    const pageWidth = doc.internal.pageSize.getWidth()

    /*
    ==========================================
    ENCABEZADO BBVA
    ==========================================
    */

    doc.setFillColor(7, 33, 70)
    doc.rect(0, 0, pageWidth, 32, 'F')

    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(24)

    doc.text('BBVA', 20, 21)

    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')

    doc.text(
      'COMPROBANTE DE PAGO',
      pageWidth - 20,
      18,
      { align: 'right' }
    )

    doc.text(
      'Sistema de Gestión Escolar',
      pageWidth - 20,
      24,
      { align: 'right' }
    )


    /*
    ==========================================
    TITULO
    ==========================================
    */

    doc.setTextColor(30, 30, 30)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(18)

    doc.text(
      'Voucher de Reinscripción',
      pageWidth / 2,
      50,
      { align: 'center' }
    )

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)

    doc.setTextColor(100, 100, 100)

    doc.text(
      'Instituto Tecnológico de Toluca',
      pageWidth / 2,
      57,
      { align: 'center' }
    )


    /*
    ==========================================
    DATOS DEL ALUMNO
    ==========================================
    */

    doc.setFillColor(7, 33, 70)
    doc.roundedRect(15, 68, pageWidth - 30, 10, 2, 2, 'F')

    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)

    doc.text(
      'DATOS DEL ALUMNO',
      20,
      75
    )


    let y = 90

    const drawRow = (label, value) => {

      doc.setFillColor(245, 247, 250)

      doc.rect(
        15,
        y - 6,
        pageWidth - 30,
        11,
        'F'
      )

      doc.setTextColor(70, 70, 70)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9)

      doc.text(label, 20, y)

      doc.setFont('helvetica', 'normal')
      doc.setTextColor(30, 30, 30)

      doc.text(value, 70, y)

      y += 13
    }


    drawRow(
      'Alumno:',
      student.nombre
    )

    drawRow(
      'Matrícula:',
      student.matricula
    )

    drawRow(
      'Carrera:',
      student.carrera
    )

    drawRow(
      'Semestre:',
      String(student.semestre)
    )

    drawRow(
      'Concepto:',
      voucher.concept
    )


    /*
    ==========================================
    MONTO
    ==========================================
    */

    y += 5

    doc.setFillColor(230, 238, 248)

    doc.roundedRect(
      15,
      y,
      pageWidth - 30,
      22,
      3,
      3,
      'F'
    )

    doc.setTextColor(7, 33, 70)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)

    doc.text(
      'IMPORTE A PAGAR',
      22,
      y + 9
    )

    doc.setFontSize(18)

    doc.text(
      `$${voucher.amount.toFixed(2)} MXN`,
      pageWidth - 22,
      y + 14,
      { align: 'right' }
    )


    /*
    ==========================================
    REFERENCIA
    ==========================================
    */

    y += 35

    doc.setFillColor(7, 33, 70)

    doc.roundedRect(
      15,
      y,
      pageWidth - 30,
      38,
      3,
      3,
      'F'
    )

    doc.setTextColor(255, 255, 255)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)

    doc.text(
      'REFERENCIA DE PAGO',
      pageWidth / 2,
      y + 10,
      { align: 'center' }
    )

    doc.setFontSize(22)

    doc.text(
      voucher.number.toString(),
      pageWidth / 2,
      y + 27,
      { align: 'center' }
    )


    /*
    ==========================================
    DATOS PARA BBVA
    ==========================================
    */

    y += 50

    doc.setFillColor(245, 247, 250)

    doc.roundedRect(
      15,
      y,
      pageWidth - 30,
      55,
      3,
      3,
      'F'
    )

    doc.setTextColor(7, 33, 70)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)

    doc.text(
      'DATOS PARA REALIZAR EL PAGO',
      22,
      y + 10
    )

    doc.setFontSize(9)

    doc.setTextColor(50, 50, 50)

    doc.text(
      'Banco:',
      22,
      y + 22
    )

    doc.setFont('helvetica', 'normal')

    doc.text(
      'BBVA',
      70,
      y + 22
    )

    doc.setFont('helvetica', 'bold')

    doc.text(
      'Institución:',
      22,
      y + 33
    )

    doc.setFont('helvetica', 'normal')

    doc.text(
      'Instituto Tecnológico de Toluca',
      70,
      y + 33
    )

    doc.setFont('helvetica', 'bold')

    doc.text(
      'Referencia:',
      22,
      y + 44
    )

    doc.setFont('helvetica', 'normal')

    doc.text(
      voucher.number.toString(),
      70,
      y + 44
    )


    /*
    ==========================================
    VENCIMIENTO
    ==========================================
    */

    y += 65

    doc.setTextColor(180, 40, 40)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)

    doc.text(
      `Fecha límite de pago: ${voucher.expiration}`,
      pageWidth / 2,
      y,
      { align: 'center' }
    )


    /*
    ==========================================
    INSTRUCCIONES
    ==========================================
    */

    y += 15

    doc.setTextColor(50, 50, 50)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)

    doc.text(
      'Instrucciones',
      20,
      y
    )

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)

    y += 8

    doc.text(
      '1. Acude a una sucursal BBVA o utiliza un medio de pago autorizado.',
      20,
      y
    )

    y += 6

    doc.text(
      '2. Proporciona la referencia de pago indicada en este voucher.',
      20,
      y
    )

    y += 6

    doc.text(
      '3. Verifica que el importe corresponda al concepto de reinscripción.',
      20,
      y
    )

    y += 6

    doc.text(
      '4. Conserva este comprobante hasta que el pago sea registrado.',
      20,
      y
    )


    /*
    ==========================================
    PIE DE PÁGINA
    ==========================================
    */

    const footerY =
      doc.internal.pageSize.getHeight() - 18

    doc.setDrawColor(200, 200, 200)

    doc.line(
      15,
      footerY - 5,
      pageWidth - 15,
      footerY - 5
    )

    doc.setTextColor(120, 120, 120)

    doc.setFontSize(7.5)

    doc.text(
      'Instituto Tecnológico de Toluca - Sistema de Gestión Escolar',
      pageWidth / 2,
      footerY,
      { align: 'center' }
    )

    doc.text(
      'Comprobante generado electrónicamente',
      pageWidth / 2,
      footerY + 5,
      { align: 'center' }
    )


    /*
    ==========================================
    GUARDAR PDF
    ==========================================
    */

    doc.save(
      `Voucher_${student.matricula}_${voucher.number}.pdf`
    )
  }


  return (
    <div className="page">

      <header className="institution-header">

        <div className="logo-area">

          <div className="tecnm-logo">
            TECNM
          </div>

          <div className="institution-name">
            <strong>
              TECNOLÓGICO NACIONAL DE MÉXICO
            </strong>

            <span>
              INSTITUTO TECNOLÓGICO DE TOLUCA
            </span>
          </div>

          <div className="itt-logo">
            ITT
          </div>

        </div>

      </header>


      <div className="portal-bar">

        <strong>
          Portal del Estudiante
        </strong>

        <div className="portal-user">

          <span>◉</span>

          <span>▾</span>

          <span>
            {student.nombre.split(' ')[0]}
          </span>

          <span>▾</span>

        </div>

      </div>


      <section className="portal-section">

        <div className="section-title">
          Información Personal
        </div>

        <div className="personal-content">

          <div className="photo-container">

            <div className="student-photo">
              FOTO
            </div>

            <strong>
              {student.nombre}
            </strong>

            <div className="institutional-email">
              ✉ {student.correo}
            </div>

          </div>


          <div className="student-information">

            <ul>

              <li>
                <strong>Número de Control:</strong>
                {student.matricula}
              </li>

              <li>
                <strong>Carrera:</strong>
                {student.carrera}
              </li>

              <li>
                <strong>Semestre:</strong>
                {student.semestre}
              </li>

              <li>
                <strong>Correo:</strong>
                {student.correo}
              </li>

              <li>
                <strong>Estado Académico:</strong>

                <span className="status">
                  ACTIVO
                </span>

              </li>

            </ul>

          </div>

        </div>

      </section>


      <div className="tabs">

        <button
          className={`tab ${
            activeTab === 'bienvenido'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setActiveTab('bienvenido')
          }
        >
          Bienvenido
        </button>


        <button
          className={`tab ${
            activeTab === 'calificaciones'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setActiveTab('calificaciones')
          }
        >
          Calificaciones
        </button>


        <button
          className={`tab ${
            activeTab === 'carga'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setActiveTab('carga')
          }
        >
          Carga
        </button>


        <button
          className={`tab ${
            activeTab === 'pagos'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setActiveTab('pagos')
          }
        >
          Generar pagos
        </button>

      </div>


      <section className="content-panel">

        {activeTab === 'bienvenido' && (

          <div>

            <h3>
              Bienvenido
            </h3>

            <p className="welcome-text">
              Bienvenido al Portal del Estudiante.
            </p>

            <p>
              Desde este portal podrás consultar tu
              información académica y realizar
              diferentes procesos escolares.
            </p>

          </div>

        )}


        {activeTab === 'calificaciones' && (

          <div>

            <h3>
              Calificaciones
            </h3>

            <p>
              Consulta tus calificaciones correspondientes
              al periodo actual.
            </p>

            <table className="academic-table">

              <thead>

                <tr>
                  <th>Materia</th>
                  <th>Calificación</th>
                  <th>Estado</th>
                </tr>

              </thead>

              <tbody>

                <tr>
                  <td>
                    Computación en la Nube
                  </td>

                  <td>
                    9.0
                  </td>

                  <td>
                    Aprobada
                  </td>
                </tr>

                <tr>
                  <td>
                    Redes Neuronales Artificiales
                  </td>

                  <td>
                    8.5
                  </td>

                  <td>
                    Aprobada
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        )}


        {activeTab === 'carga' && (

          <div>

            <h3>
              Carga Académica
            </h3>

            <p>
              Consulta las materias que tienes registradas
              para el periodo actual.
            </p>

          </div>

        )}


        {activeTab === 'pagos' && (

          <div>

            <h3>
              Generar pagos
            </h3>

            <p>
              Desde esta sección puedes generar tu voucher
              para realizar el pago correspondiente a tu
              reinscripción.
            </p>


            {!reference && (

              <div className="voucher-box">

                <div className="voucher-header">
                  Reinscripción
                </div>

                <div className="voucher-body">

                  <div className="voucher-data">

                    <div className="voucher-row">
                      <span>Alumno:</span>

                      <strong>
                        {student.nombre}
                      </strong>
                    </div>

                    <div className="voucher-row">
                      <span>Matrícula:</span>

                      <strong>
                        {student.matricula}
                      </strong>
                    </div>

                    <div className="voucher-row">
                      <span>Carrera:</span>

                      <strong>
                        {student.carrera}
                      </strong>
                    </div>

                    <div className="voucher-row">
                      <span>Semestre:</span>

                      <strong>
                        {student.semestre}
                      </strong>
                    </div>

                    <div className="voucher-row">
                      <span>Concepto:</span>

                      <strong>
                        REINSCRIPCIÓN
                      </strong>
                    </div>

                    <div className="voucher-row">
                      <span>Monto:</span>

                      <strong className="amount">
                        $1,850.00 MXN
                      </strong>
                    </div>

                  </div>


                  <div className="voucher-action">

                    <div className="voucher-icon">
                      $
                    </div>

                    <strong>
                      Voucher de pago
                    </strong>

                    <p>
                      Genera tu voucher para obtener
                      tu referencia de pago.
                    </p>

                    <button
                      className="voucher-button"
                      onClick={generateReference}
                    >
                      Generar Voucher
                    </button>

                  </div>

                </div>

              </div>

            )}


            {reference && (

              <div className="generated-voucher">

                <div className="voucher-success">
                  ✓ Voucher generado correctamente
                </div>

                <div className="voucher-title">
                  Voucher de pago
                </div>

                <table className="voucher-table">

                  <tbody>

                    <tr>
                      <td>Alumno</td>

                      <td>
                        {student.nombre}
                      </td>
                    </tr>

                    <tr>
                      <td>Matrícula</td>

                      <td>
                        {student.matricula}
                      </td>
                    </tr>

                    <tr>
                      <td>Concepto</td>

                      <td>
                        {reference.concept}
                      </td>
                    </tr>

                    <tr>
                      <td>Monto</td>

                      <td>
                        ${reference.amount.toFixed(2)} MXN
                      </td>
                    </tr>

                    <tr>
                      <td>
                        Fecha de vencimiento
                      </td>

                      <td>
                        {reference.expiration}
                      </td>
                    </tr>

                    <tr>
                      <td>
                        Referencia de pago
                      </td>

                      <td className="reference">
                        {reference.number}
                      </td>
                    </tr>

                  </tbody>

                </table>


                <div className="voucher-actions">

                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(
                        reference.number.toString()
                      )
                    }
                  >
                    Copiar referencia
                  </button>


                  <button
                    onClick={() =>
                      generatePDF(reference)
                    }
                  >
                    Descargar PDF
                  </button>

                  <button
                    onClick={() =>
                      window.print()
                    }
                  >
                    Imprimir voucher
                  </button>

                </div>

              </div>

            )}

          </div>

        )}

      </section>


      <footer>

        <div className="footer-links">

          <a href="#">
            Ingresar a tu correo institucional
          </a>

          <a href="#">
            Últimas noticias
          </a>

        </div>

        <div className="footer-line"></div>

        <p>
          Instituto Tecnológico de Toluca
        </p>

        <p>
          Instituto Tecnológico de Toluca -
          Todos los derechos reservados
        </p>

        <p>
          Sistema de Gestión Escolar
        </p>

      </footer>

    </div>
  )
}

export default App