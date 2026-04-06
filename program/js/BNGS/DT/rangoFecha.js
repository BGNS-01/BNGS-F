switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            securityT()
            
            function search() {

                  waiting()

                  var DateI = document.getElementById('DateI').value
                  var DateF = document.getElementById('DateF').value
                  var TypeReport = document.getElementById('TypeReport').value

                  switch (DateI, DateF, true) {
                        case DateI == '' || DateF == '' || TypeReport == '':
                              swal({
                                    title: "Campos Vacios",
                                    text: "Debe llenar ambos campos",
                                    icon: "warning",
                                    timer: 2000
                              });
                              break;
                        default:

                              swal({
                                    title: `Espere unos segundos`,
                                    icon: `warning`,
                                    buttons: false,
                              })

                              axios.get(`${url}/Report/GetRange/${DateI}/${DateF}/${TypeReport}`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {

                                          var data = res.data;
                                          var table = "";
                                          for (var i = 0; i < data.length; i++) {
                                                table += "<tbody><tr><td>" + data[i].date +
                                                      "</td><td>" + data[i].name +
                                                      "</td><td>" + data[i].description +
                                                      "</td><td>" + data[i].departament +
                                                      "</td><td>" + data[i].job + "</td><td>" + data[i].nameReceive +
                                                      "</td><td>" + data[i].observations + "</td><td>" + data[i].typeReport + "</td></tr></tbody>";
                                                document.getElementById('table').innerHTML = table;
                                          }

                                          swal({
                                                title: `Fechas Encontradas`,
                                                text: `Las Fechas han sido encontradas exitosamente`,
                                                icon: `success`,
                                                buttons: false,
                                                timer: 1000
                                          })
                                    })
                                    .catch(function (error) {
                                          if (error.response) {
                                                document.getElementById('table').innerHTML = "";
                                                swal({
                                                      title: `Fechas no Disponibles`,
                                                      text: `Las Fechas ingresadas en esta fecha no existen`,
                                                      icon: `warning`,
                                                      buttons: false,
                                                })
                                          }
                                    });
                              break;
                  }


            }

            /* Generar PDF */
            function generate() {

                  //Inicio Generar PDF
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Times-Roman");
                  var pageHeight = 0;
                  pageHeight = doc.internal.pageSize.height;
                  specialElementHandlers = {
                        '#bypassme': function (element, renderer) {
                              return true
                        }
                  };
                  margins = {
                        top: 150,
                        bottom: 60,
                        left: 40,
                        right: 40,
                        width: 600
                  };
                  var y = 20;
                  doc.setLineWidth(2);
                  doc.setFontType('bold')
                  doc.text(310, y = y + 30, "Listado de Expedientes ");
                  doc.autoTable({
                        html: '#tablaCompleta',
                        startY: 70,
                        theme: 'grid',
                        columnStyles: {
                              0: {
                                    cellWidth: 80,
                              },
                              1: {
                                    cellWidth: 200,
                              },
                              2: {
                                    cellWidth: 100,
                              },
                              3: {
                                    cellWidth: 70,
                              },
                              4: {
                                    cellWidth: 50,
                              },
                              5: {
                                    cellWidth: 70,
                              },
                              6: {
                                    cellWidth: 90,
                              },
                              7: {
                                    cellWidth: 60,
                              },
                        },
                        styles: {
                              minCellHeight: 5
                        }
                  })
                  doc.save('Listado de Expedientes.pdf');
            }

            break;
}