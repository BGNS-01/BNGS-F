switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Id = 0
        var Code = 0
        security()

        function GetAll() {
            axios.get(`${url}/CARegisters/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tootip\" title=\"Editar \" data-placement=\"top\" id=\"update\" class=\"btn btn-outline-primary\"><i class=\"bi bi-pen-fill\"></i></button><button data-toggle=\"tooltip\" title=\"PDF\" data-placement=\"top\" id=\"PDF\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button><button data-toggle=\"tooltip\" title=\"Imagenes\" data-placement=\"top\" id=\"picture\" class=\"btn btn-primary\"><i class=\"bi bi-images\"></i></button></div>"
                                },
                                { data: 'code' },
                                { data: 'name' },
                                { data: 'province' },
                                { data: 'municipality' },
                                { data: 'municipalDistrict' },
                                { data: 'sectorID' },
                                { data: 'parcel' },
                                { data: 'dc' },
                                { data: 'area' },
                                {
                                    data: 'estimatedCost',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                { data: 'ocupation' },
                                { data: 'use' },
                                { data: 'status' },
                                { data: 'initial' },
                                { data: 'conclusion' },
                                { data: 'nota' },
                                { data: 'user' },
                                { data: 'date' },
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                            "order": [[0, "desc"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_ de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": ">",
                                    "sPrevious": "<"
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }

                            }
                        })

                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();

                            if (action == 'update') {
                                Id = data.id
                                Code = data.code
                                document.getElementById('ProvinceID').value = data.provinceID
                                document.getElementById('Name').value = data.name
                                document.getElementById('Note').value = data.nota
                                document.getElementById('SectorList').value = data.sector
                                document.getElementById('Parcel').value = data.parcel
                                document.getElementById('DC').value = data.dc
                                document.getElementById('Area').value = data.area
                                document.getElementById('Ocupation').value = data.ocupation
                                document.getElementById('EstimatedCost').value = data.estimatedCost
                                document.getElementById('Status').value = data.status
                                document.getElementById('Use').value = data.use
                                document.getElementById('Initial').value = editionDate(data.initial)
                                document.getElementById('Conclusion').value = editionDate(data.conclusion)
                                $('select').selectpicker('refresh');
                                axios.get(`${url}/CARegisters/GetPDF/${data.id}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        document.getElementById('output').src = res.data.photo1
                                        document.getElementById('output1').src = res.data.photo2
                                        document.getElementById('output2').src = res.data.photo3
                                        document.getElementById('output3').src = res.data.photo4
                                        document.getElementById('output4').src = res.data.photo5
                                        document.getElementById('output5').src = res.data.photo6
                                        document.getElementById('output6').src = res.data.photo7
                                        axios.get(`${url}/Municipalities/GetByProvince/${document.getElementById("ProvinceID").value}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                removeOptions(document.getElementById('MunicipalityID'))
                                                var dataM = res.data;
                                                for (var i = 0; i < dataM.length; i++) {
                                                    var opt = dataM[i].name
                                                    var option = document.createElement("option");
                                                    option.textContent = opt;
                                                    option.value = dataM[i].id;
                                                    document.getElementById('MunicipalityID').appendChild(option);
                                                }
                                                document.getElementById('MunicipalityID').value = data.municipalityID
                                                $('#MunicipalityID').selectpicker('refresh');

                                                axios.get(`${url}/MunicipalDistrict/GetByMunicipality/${data.municipalityID}`, {
                                                    responseType: 'json'
                                                })
                                                    .then(function (res) {
                                                        removeOptions(document.getElementById("MunicipalDistrictID"))
                                                        var dataD = res.data;
                                                        for (var i = 0; i < dataD.length; i++) {
                                                            var opt = dataD[i].name
                                                            var option = document.createElement("option");
                                                            option.textContent = opt;
                                                            option.value = dataD[i].id;
                                                            document.getElementById("MunicipalDistrictID").appendChild(option);
                                                        }
                                                        document.getElementById('MunicipalDistrictID').value = data.municipalDistrictID

                                                        Sectors(data.sector)
                                                        $('select').selectpicker('refresh');
                                                    })
                                            })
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
                                document.getElementById('SectorList').value = data.sector
                                $('select').selectpicker('refresh');
                                $("#modalEdition").modal();
                            }

                            if (action == "PDF") {
                                axios.get(`${url}/CARegisters/GetPDF/${data.id}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        res.data.photo1 = Imagebase64(res.data.photo1)
                                        res.data.photo2 = Imagebase64(res.data.photo2)
                                        res.data.photo3 = Imagebase64(res.data.photo3)
                                        res.data.photo4 = Imagebase64(res.data.photo4)
                                        res.data.photo5 = Imagebase64(res.data.photo5)
                                        res.data.photo6 = Imagebase64(res.data.photo6)
                                        res.data.photo7 = Imagebase64(res.data.photo7)
                                        var doc = new jsPDF('l', 'pt', 'letter');
                                        doc.setFont("Timonth-Roman");
                                        doc.setFontSize(13);
                                        doc.addImage(res.data.photo1, 'JPEG', 40, 10, 250, 200);
                                        doc.addImage(res.data.photo2, 'JPEG', 40, 220, 250, 190);
                                        doc.addImage(res.data.photo6, 'JPEG', 300, 10, 240, 200);
                                        doc.addImage(res.data.photo7, 'JPEG', 300, 220, 240, 190);
                                        doc.addImage(res.data.photo3, 'JPEG', 550, 10, 200, 200);
                                        doc.addImage(res.data.photo4, 'JPEG', 550, 220, 200, 140);
                                        doc.addImage(res.data.photo5, 'JPEG', 550, 380, 200, 120);
                                        doc.autoTable({
                                            theme: 'grid',
                                            tableWidth: 200,
                                            startY: 515,
                                            margin: {
                                                left: 550
                                            },
                                            styles: {
                                                fontSize: 10,
                                                font: "Times-Roman",
                                                margin: { horizontal: 10 },
                                                minCellHeight: 5,
                                            }, columnStyles: {
                                                0: {
                                                    fontStyle: 'bold',
                                                    cellWidth: 90,
                                                },
                                                2: {
                                                    fontStyle: 'bold',
                                                }
                                            },
                                            body: [
                                                ["Fecha Inicio:", `${data.initial}`],
                                                ["Fecha Conclusión:", `${data.conclusion}`],
                                            ],
                                        })
                                        doc.autoTable({
                                            theme: 'grid',
                                            tableWidth: 500,
                                            startY: 420,
                                            styles: {
                                                fontSize: 10,
                                                font: "Times-Roman",
                                                margin: { horizontal: 10 },
                                                minCellHeight: 0,
                                            }, columnStyles: {
                                                0: {
                                                    fontStyle: 'bold',
                                                },
                                                2: {
                                                    fontStyle: 'bold',
                                                }
                                            },
                                            body: [
                                                ["NOMBRE:", `${data.name}`, 'ESTATUS:', `${data.status}`],
                                                ["PROVINCIA:", `${data.province}`, 'MUNICIPIO:', `${data.municipality}`],
                                                ["DISTRITO MUNICIPAL:", `${data.municipalDistrict}`, "SECTOR:", `${data.sectorID}`],
                                                ["PARCELA:", `${data.parcel}`, 'D.C:', `${data.dc}`],
                                                ["AREA M2:", Intl.NumberFormat("en-US").format(data.area), 'COSTO ESTIMADO:', Intl.NumberFormat("en-US").format(data.estimatedCost)],
                                                ["OCUPACIÓN:", `${data.ocupation}`, 'USO RECOMENDADO:', data.use],
                                            ],
                                        })
                                        window.open(doc.output('bloburl'))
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

                            if (action == "picture") {
                                Id = data.id
                                $("#modalImage").modal();
                                axios.get(`${url}/CARegisters/GetByPDF/${data.id}/1`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        document.getElementById('detaitlsImage').src = res.data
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
                        });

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

        function changeImage(image) {
            axios.get(`${url}/CARegisters/GetByPDF/${Id}/${image}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('detaitlsImage').src = res.data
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


        function saveData(ProvinceID, MunicipalityID, SectorID, Sector, Parcel, DC, Area, Ocupation, EstimatedCost, Status, Use, User, DateN, Initial, Conclusion, Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Name, MunicipalDistrictID, Note) {
            switch (true) {
                case Name == '':
                    swal({
                        title: "Campos Vacíos",
                        text: "Rellene los Campos para continuar",
                        icon: "warning",
                    });
                    break;
                default:

                    axios.put(`${url}/CARegisters/Put/${Id}`, {
                        ID: Id,
                        Name: Name,
                        Nota: Note,
                        ProvinceID: ProvinceID,
                        MunicipalityID: MunicipalityID,
                        Parcel: Parcel,
                        Code: Code,
                        SectorID: SectorID,
                        DC: DC,
                        Area: Area,
                        Ocupation: Ocupation,
                        EstimatedCost: EstimatedCost,
                        Status: Status,
                        Use: Use,
                        User: User,
                        Date: DateN,
                        Initial: Initial,
                        Conclusion: Conclusion,
                        Photo1: Photo1,
                        Photo2: Photo2,
                        Photo3: Photo3,
                        Photo4: Photo4,
                        Photo5: Photo5,
                        Photo6: Photo6,
                        Photo7: Photo7,
                        ActualDate: DateN,
                        MunicipalDistrictID: MunicipalDistrictID
                    }).then(function (response) {
                        axios.post(`${url}/CATrackings/Post`, {
                            Code: Code,
                            Note: 'Código Modificado',
                            ProvinceID: ProvinceID,
                            MunicipalityID: MunicipalityID,
                            Sector: Sector,
                            Parcel: Parcel,
                            DC: DC,
                            Area: Area,
                            Ocupation: Ocupation,
                            EstimatedCost: EstimatedCost,
                            Status: Status,
                            Use: Use,
                            User: User,
                            Date: DateN,
                            Initial: Initial,
                            Conclusion: Conclusion,
                            MunicipalDistrictID: MunicipalDistrictID,
                            ActualDate: DateN,
                            Name: Name,
                            Nota: Note,
                        }).then(function (response) {
                            $("#modalEdition").modal('hide');
                            document.getElementById('Sector').hidden = true
                            document.getElementById('Sector').value = ""

                            swal({
                                title: " Editado ",
                                text: "Formulario Editado Exitosamente!",
                                icon: "success",
                                buttons: false,
                                timer: 1000
                            });
                            refreshTable("table", `${url}/CARegisters/GetAll`)
                        }).catch(function (error) {
                            if (error.response) {
                                swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                                });
                            }
                        });
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });

                    break;
            }
        }

        /* Generar PDF */
        function generate() {

            var table = $('#table').DataTable();
            table.columns([1,17,18,19]).visible(false);
            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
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
            doc.text(310, y = y + 30, "Listado General de Recuperación ");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: {
                    fontSize: 9,
                    font: "Timonth-Roman"
                },
                theme: 'grid',
            })
            window.open(doc.output('bloburl'))
            table.columns([1,17,18,19]).visible(true);
        }

        function search() {

            waiting()

            var DateI = document.getElementById('DateI').value
            var DateF = document.getElementById('DateF').value

            switch (DateI, DateF, true) {
                case DateI == '' && DateF == '':
                    swal({
                        title: "Campos Vacios",
                        text: "Debe llenar ambos campos",
                        icon: "warning",
                        timer: 2000
                    });
                    break;
                case DateI == '' && DateF != '':
                    waiting()
                    refreshTable('table', `${url}/CARegisters/GetRange/null/${DateF}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                case DateI != '' && DateF == '':
                    waiting()
                    refreshTable('table', `${url}/CARegisters/GetRange/${DateI}/null`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                default:
                    waiting()
                    refreshTable('table', `${url}/CARegisters/GetRange/${DateI}/${DateF}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
            }


        }

        break;
}
