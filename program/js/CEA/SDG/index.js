switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            index()
            
            function Get() {
                  axios.get(`${url}/SDGRegister/GetAllTracking`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var myTable = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'card' },
                                                { data: 'nameProject' },
                                                { data: 'user' },
                                                { data: 'dateUser' }
                                          ],
                                          aLengthMenu: [[3], [3]],
                                          order: [[0, 'desc']],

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

                                    var container = $('<div/>').insertBefore(myTable.table().container());

                                    var axis = {
                                          id: 'user',
                                          min: 0,
                                          title: {
                                                text: 'Usuarios',
                                          },
                                    };

                                    var chart = Highcharts.chart(container[0], {
                                          chart: {
                                                type: "pie",
                                          },
                                          title: {
                                                text: 'Historial de Cambios',
                                          },
                                          xAxis: {
                                                type: 'category',
                                                labels: {
                                                      rotation: -50,
                                                }
                                          },
                                          yAxis: axis,
                                          series: [
                                                {
                                                      name: "Cantidad",
                                                      data: chartData(myTable)
                                                },
                                          ],
                                    });

                                    // On each draw, update the data in the chart
                                    myTable.on('draw', function () {
                                          chart.series[0].setData(chartData(myTable));
                                    })

                                    function chartData(myTable) {
                                          var counts = {};

                                          // Count the number of entries for each position
                                          myTable
                                                .column(3, { search: 'applied' })
                                                .data()
                                                .each(function (val) {
                                                      if (counts[val]) {
                                                            counts[val] += 1;
                                                      } else {
                                                            counts[val] = 1;
                                                      }
                                                });

                                          // And map it to the format highcharts uses
                                          return $.map(counts, function (val, date) {
                                                return {
                                                      name: date,
                                                      y: val,
                                                };
                                          });
                                    }

                              }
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

            function GetValuArr() {
                  axios.get(`${url}/SDGRegister/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              CalculateIngenios(res.data)
                              CalculateMinas(res.data)
                              CalculateValueArr(res.data)
                              if (res.status == 200) {
                                    var tableArr = $('#tableArr').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'card' },
                                                { data: 'tenant' },
                                                { data: 'nameProject' },
                                          ],
                                          aLengthMenu: [[3], [3]],
                                          order: [[0, 'desc']],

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

                                    var container = $('<div/>').insertBefore(tableArr.table().container());

                                    var axis = {
                                          id: 'valueArrNo',
                                          min: 0,
                                          title: {
                                                text: 'Precio',
                                          },
                                    };

                                    var chart = Highcharts.chart(container[0], {
                                          chart: {
                                                type: "pie",
                                          },
                                          title: {
                                                text: 'Arrendatario',
                                          },
                                          xAxis: {
                                                type: 'category',
                                                labels: {
                                                      rotation: -50,
                                                }
                                          },
                                          yAxis: axis,
                                          series: [
                                                {
                                                      name: "Cantidad",
                                                      data: chartData(tableArr)
                                                },
                                          ],
                                    });

                                    // On each draw, update the data in the chart
                                    tableArr.on('draw', function () {
                                          chart.series[0].setData(chartData(tableArr));
                                    })

                                    function chartData(tableArr) {
                                          var counts = {};

                                          // Count the number of entries for each position
                                          tableArr
                                                .column(3, { search: 'applied' })
                                                .data()
                                                .each(function (val) {
                                                      if (counts[val]) {
                                                            counts[val] += 1;
                                                      } else {
                                                            counts[val] = 1;
                                                      }
                                                });

                                          // And map it to the format highcharts uses
                                          return $.map(counts, function (val, date) {
                                                return {
                                                      name: date,
                                                      y: val,
                                                };
                                          });
                                    }
                              }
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

            function CalculateIngenios(data) {
                  var TotalIN = 0
                  for (var i = 0; i < data.length; i++) {
                        if (data[i].type == "Ingenio") {
                              TotalIN++;
                        }
                  }
                  document.getElementById("TotalIN").innerHTML = formatterNum(TotalIN)
            }

            function CalculateMinas(data) {
                  var TotalMi = 0
                  for (var i = 0; i < data.length; i++) {
                        if (data[i].type == "Minas") {
                              TotalMi++;
                        }
                  }
                  document.getElementById("TotalMi").innerHTML = formatterNum(TotalMi)

            }

            function CalculateValueArr(data) {
                  var TotalVA = 0
                  for (var i = 0; i < data.length; i++) {
                        TotalVA = TotalVA + data[i].valueArrNo
                  }
                  document.getElementById("TotalVA").innerHTML = formatter(TotalVA)
            }

           
            break;
}


