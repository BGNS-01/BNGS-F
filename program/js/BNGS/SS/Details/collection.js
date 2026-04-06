switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            // Seguridad
            security()

            //Lista General
            function GetAll() {
                  axios.get(`${url}/Product/GetAllUnion`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              console.log(data)
                              var table = "";
                              for (var i = 0; i < data.length; i++) {
                                    var InitialValue = Intl.NumberFormat().format(data[i].initialV)
                                    var FinalValue = Intl.NumberFormat().format(data[i].finalV)
                                    var Percent1 = Intl.NumberFormat().format(data[i].percent1)
                                    var Percent2 = Intl.NumberFormat().format(data[i].percent2)

                                    table += "<tbody><tr><td>" + data[i].noLot +
                                          "</td><td>" + data[i].description +
                                          "</td><td>" + InitialValue +
                                          "</td><td>" + FinalValue + "</td><td>" + Percent1 + "</td><td>" + Percent2 +
                                          "</td><td>" + data[i].name + "</td><td>" + data[i].identityCard +
                                           "</td></tr></tbody>";
                              }
                              document.getElementById('table').innerHTML = table;
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });

            }

            //PDF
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
                  doc.text(300, y = y + 30, "Reporte de Lotes Rematados");
                  doc.setFontSize(15);
                  doc.text(307, y = y + 28, "Total de Subasta Recaudada");
                  doc.autoTable({
                        html: '#TotalTable',
                        startY: 100,
                        theme: 'grid',
                        styles: {
                              minCellHeight: 5
                        },
                        headStyles: {
                              halign: 'center',
                        },
                        columnStyles: {
                              0: {
                                    cellWidth: 142.25,
                                    halign: 'center'
                              },
                              1: {
                                    cellWidth: 142.25,
                                    fontStyle: 'bold',
                                    halign: 'center'
                              },
                              2: {
                                    cellWidth: 142.25,
                                    halign: 'center'
                              },
                              3: {
                                    cellWidth: 142.25,
                                    halign: 'center'
                              },
                              4: {
                                    cellWidth: 142.25,
                                    fontStyle: 'bold',
                                    halign: 'center'
                              }
                        },
                  })

                  doc.setFontSize(15);
                  doc.text(350, y = y + 100, "Listado de Lotes");
                  doc.autoTable({
                        html: '#FullTable',
                        startY: 200,
                        theme: 'grid',
                        styles: {
                              minCellHeight: 5
                        },
                        
                        headStyles: {
                              minCellHeight: 5,
                              halign: 'center',
                              lineWidth: 0.5
                        },
                        columnStyles: {
                              1: {
                                    cellWidth: 130,
                              },/* 
                              6: {
                                    cellWidth: 80,
                              },
                              8: {
                                    cellWidth: 50,
                              },
                              9: {
                                    cellWidth: 50,
                              },
                              10: {
                                    cellWidth: 80,
                              } */
                        },
                  })
                  doc.save('Reporte de Lotes Rematados ' + document.getElementById('No').value + '.pdf');
            }

            //Buscar SUbasta
            function search() {
                  
                  //Espere unos segundos
                  waiting()
      
                  axios.get(`${url}/Product/GetPOId/${document.getElementById('No').value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              var table = "";

                              var tabla = ''
                              var tInicial = 0
                              var tFinal = 0
                              var tPercent1 = 0
                              var tPercent2 = 0
                              var Total = 0

                              for (var i = 0; i < data.length; i++) {
                                    var InitialValue = Intl.NumberFormat().format(data[i].initialV)
                                    var FinalValue = Intl.NumberFormat().format(data[i].finalV)
                                    var Percent1 = Intl.NumberFormat().format(data[i].percent1)
                                    var Percent2 = Intl.NumberFormat().format(data[i].percent2)

                                    table += "<tbody><tr><td>" + data[i].noLot +
                                          "</td><td>" + data[i].description +
                                          "</td><td>" + InitialValue +
                                          "</td><td>" + FinalValue + "</td><td>" + Percent1 + "</td><td>" + Percent2 +
                                          "</td><td>" + data[i].name + "</td><td>" + data[i].identityCard +
                                           "</td></tr></tbody>";

                                    tInicial += +(data[i].initialV)
                                    tFinal += +(data[i].finalV)
                                    tPercent1 += +(data[i].percent1)
                                    tPercent2 += +(data[i].percent2)
                                    Total = tPercent1 + tPercent2

                              }
                              document.getElementById('table').innerHTML = table;

                              tabla += "<tbody><tr><td>" + Intl.NumberFormat().format(tInicial) +
                                    "</td><td>" + Intl.NumberFormat().format(tFinal) +
                                    "</td><td>" + Intl.NumberFormat().format(tPercent1) +
                                    "</td><td>" + Intl.NumberFormat().format(tPercent2) +
                                    "</td><td>" + Intl.NumberFormat().format(Total) + "</td></tr></tbody>";

                              document.getElementById('BodyTotal').innerHTML = tabla;

                              swal({
                                    title: "Datos Cargados",
                                    text: "Listado de Lotes",
                                    icon: "success",
                                    buttons: false,
                                    timer: 1000
                              });

                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Subasta sin Rematados",
                                          text: "Esta Subasta no ha sido Rematada",
                                          icon: "error",
                                          buttons: false,
                                          timer: 3000
                                    });
                                    document.getElementById('table').innerHTML = ''
                                    document.getElementById('BodyTotal').innerHTML = '';
                              }
                        });
            }

            // Espere unos segundos 
            function waiting() {
                swal({
                    title: "Espere unos segundos..",
                    text: "No presione nada",
                    icon: "warning",
                    buttons: false
                });
            }

            //Enter Input
            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });
            break;
}