switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            var Link = window.location.search
            Link = Link.replaceAll("?", "")
            function SeeVencidas() {
                  if (Link != "") {
                        document.getElementById('myInput').value = Link
                        searchDate()
                  }
            }

            function searchDate() {
                  var myInput = document.getElementById('myInput').value
                  var table = $('#table').DataTable();
                  table.search(myInput).draw();
                  var tableID = document.getElementById("table")

                  ValueArr = 0
                  ValueUnit = 0


                  for (var i = 1; i < tableID.rows.length; i++) {
                        var valorValueArr = + tableID.rows[i].cells[18].innerHTML
                        .replaceAll("Mensual", "")
                        .replaceAll("Anual", "")
                        .replaceAll("RD$", "")
                        .replaceAll(",", "")
                        .replaceAll("USD$", "")
                        .replaceAll("EUR$", "")
                        ValueArr += +(valorValueArr)
                        var valorValueUnit= + tableID.rows[i].cells[19].innerHTML
                        .replaceAll("Mensual", "")
                        .replaceAll("Anual", "")
                        .replaceAll("RD$", "")
                        .replaceAll(",", "")
                        .replaceAll("USD$", "")
                        .replaceAll("EUR$", "")
                        ValueUnit += +(valorValueUnit)
                  }
                  document.getElementById("TotalVA").innerHTML = formatter(ValueArr)
                  document.getElementById("TotalVU").innerHTML = formatter(ValueUnit)

            }


            function Calculate(data) {
                  valueArr = 0
                  valueUnit = 0

                  for (var i = 0; i < data.length; i++) {
                        valueArr += +(data[i].valueArrNo)
                        valueUnit += +(data[i].valueUnit)

                  }
                  document.getElementById("TotalVA").innerHTML = formatter(valueArr)
                  document.getElementById("TotalVU").innerHTML = formatter(valueUnit)

            }

            function Get() {
                  axios.get(`${url}/SDGRegister/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              Calculate(res.data)
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'tenant' },
                                                { data: 'identity' },
                                                { data: 'landlord' },
                                                { data: 'representative' },
                                                { data: 'phone' },
                                                { data: 'region' },
                                                { data: 'province' },
                                                { data: 'address' },
                                                { data: 'type' },
                                                { data: 'card' },
                                                { data: 'nameProject' },
                                                { data: 'materialType' },
                                                { data: 'dateEntry' },
                                                { data: 'time' },
                                                { data: 'dateExpiration' },
                                                { data: 'area' },
                                                { data: 'classification' },
                                                {
                                                      data: null,
                                                      render: function formatter(data, type, row) {
                                                            data.valueArrNo = +data.valueArrNo
                                                            data.valueArrNo = data.valueArrNo.toFixed(2)
                                                            data.valueArrNo = Intl.NumberFormat("en-US", {
                                                                  minimumFractionDigits: 2,
                                                                  maximumFractionDigits: 2,
                                                            }).format(data.valueArrNo)
                                                            return data.currency + "$ " + data.valueArrNo + " " + data.timeValueArr
                                                      }
                                                },
                                                { data: 'valueUnit' },
                                                { data: 'dc' },
                                                { data: 'parcel' },
                                                { data: 'extractionPrice' },
                                                { data: 'extractionPrice3' },
                                                { data: 'status' },
                                                { data: 'observation' },
                                                { data: 'user' },
                                                { data: 'dateUser' }
                                          ],

                                          scrollY: '500px',
                                          scrollCollapse: true,
                                          paging: false,
                                          scrollX: '800px',
                                          aLengthMenu: [[-1], ["Todos"]],

                                          //Cambiando el Lenguaje por defecto a Español
                                          language: {
                                                "sProcessing": "Procesando...",
                                                "sLengthMenu": "",
                                                "sZeroRecords": "No se encontraron resultados",
                                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                "sInfo": "_START_ al _END_ de _TOTAL_ ",
                                                "sInfoEmpty": "",
                                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                                "sInfoPostFix": "",
                                                "sSearch": "Buscar:",
                                                "sUrl": "",
                                                "sInfoThousands": ",",
                                                "sLoadingRecords": "Cargando...",
                                                "oPaginate": {
                                                      "sFirst": "",
                                                      "sLast": "",
                                                      "sNext": "",
                                                      "sPrevious": ""
                                                },
                                                "oAria": {
                                                      "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                                      "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                                }

                                          }
                                    })
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          window.location.replace('./Update.html?' + data.id)
                                    });
                              }
                              SeeVencidas()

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

            function search() {

                  waiting()

                  var DateI = document.getElementById('DateI').value
                  var DateF = document.getElementById('DateF').value
                  var Type = document.getElementById('Type').value

                  switch (DateI, DateF, true) {
                        case DateI == '' || DateF == '' || Type == '':
                              swal({
                                    title: "Campos Vacios",
                                    text: "Debe llenar ambos campos",
                                    icon: "warning",
                                    timer: 2000
                              });
                              break;
                        default:

                              swal({
                                    title: `Datos Encontrados`,
                                    icon: `success`,
                                    buttons: false,
                                    timer: 2000
                              })
                              refreshTable('table', `${url}/SDGRegister/GetRange/${DateI}/${DateF}/${Type}`)
                              break;
                  }


            }

            function generate() {
                  //Inicio Generar PDF
                  var table = $('#table').DataTable();
                  table.columns([4, 6, 12, 14, 17, 19, 20, 25, 26, 27]).visible(false);
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Timonth-Roman");
                  var y = 20;
                  doc.setLineWidth(2);
                  doc.text(320, y = y + 30, `Listado de Arrendamiento`);

                  doc.autoTable({
                        startY: 70,
                        styles: { font: "Timonth-Roman" },
                        theme: 'grid',
                        styles: {
                              minCellHeight: 5,
                              fontSize: 8,
                              fontStyle: 'bold',
                        },
                        head: [['Total Arrendamiento', 'Total Unidad']],
                        body: [
                              [document.getElementById("TotalVA").innerHTML, document.getElementById("TotalVU").innerHTML],
                        ]
                  })
                  let finalY = doc.lastAutoTable.finalY + 20;
                  //Generar Tabla por Html
                  doc.autoTable({
                        html: '#table',
                        startY: finalY,
                        styles: { font: "Timonth-Roman" },
                        theme: 'grid',
                        styles: {
                              minCellHeight: 5,
                              fontSize: 6,
                        }
                  })
                  window.open(doc.output('bloburl'))
                  table.columns([4, 6, 12, 14, 17, 19, 20, 25, 26, 27]).visible(true);
            }

            setInterval(() => {
                  var rows = document.getElementById("tbody").rows.length
                  if (rows == 0) {
                        Get()
                  }
            }, 1000);

            break;
}