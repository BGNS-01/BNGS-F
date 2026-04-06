switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        var Id = 0
        var AddDescription = document.getElementById('AddDescription')

        function getAll() {
            axios.get(`${url}/CEAEquipment/Get`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $.fn.dataTable.ext.errMode = 'none';

                        var table = $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Editar\"  data-placement=\"top\" id=\"update\"  class=\"btn btn-outline-danger\"> Editar</button></div>"
                                },
                                { data: 'classifications' },
                                { data: 'descriptions' },
                                { data: 'types' },
                                { data: 'typePropertys' },
                                { data: 'amount' },
                                { data: 'units' },
                                { data: 'unitCost' },
                                { data: 'inputType' },
                                { data: 'groupPropertys' },
                                { data: 'tradeMark' },
                                { data: 'exemplar' },
                                { data: 'year' },
                                { data: 'serial' },
                                { data: 'color' },
                                { data: 'licensePlate' },
                                { data: 'chassis' },
                                { data: 'bn' },
                                { data: 'race' },
                                { data: 'conditionActive' },
                                { data: 'departaments' },
                                { data: 'provinces' },
                                { data: 'date' },
                                { data: 'user' },
                            ],

                            dom: 'Bfrtip',
                            buttons: [
                                {
                                    extend: 'excelHtml5',
                                    text: '<button class="btn btn-success">Excel</button>',
                                },
                                {
                                    text: '<button class="btn btn-danger" onclick="pdf()">PDF</button>'
                                }
                            ],
                            aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],


                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": "Siguiente",
                                    "sPrevious": "Anterior"
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }
                            }
                        })
                        $('button.toggle-vis').on('click', function (e) {
                            e.preventDefault();

                            // Get the column API object
                            var column = table.column($(this).attr('data-column'));

                            // Toggle the visibility
                            column.visible(!column.visible());
                        });
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            document.getElementById('Amount1').value = data.amount
                            document.getElementById('UnitCost1').value = data.unitCost
                            document.getElementById('InputType1').value = data.inputType
                            document.getElementById('TradeMark1').value = data.tradeMark
                            document.getElementById('Exemplar1').value = data.exemplar
                            document.getElementById('Year1').value = data.year
                            document.getElementById('Serial1').value = data.serial
                            document.getElementById('Color1').value = data.color
                            document.getElementById('BN1').value = data.bn
                            document.getElementById('Chassis1').value = data.chassis
                            document.getElementById('LicensePlate1').value = data.licensePlate
                            document.getElementById('Race1').value = data.race
                            document.getElementById('Classification1').value = data.classifications
                            document.getElementById('Departament1').value = data.departaments
                            document.getElementById('Description1').value = data.descriptions
                            document.getElementById('GroupProperty1').value = data.groupPropertys
                            document.getElementById('Province1').value = data.provinces
                            document.getElementById('Type1').value = data.types
                            document.getElementById('TypeProperty1').value = data.typePropertys
                            document.getElementById('Unit1').value = data.units
                            document.getElementById('ConditionActive1').value = data.conditionActive
                            axios.get(`${url}/CEAEquipment/GetPhoto/${data.id}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    Photo = document.getElementById('output1')
                                    Photo.src = ''
                                    Photo.src = res.data.photo;
                                })
                                .catch(function (error) {
                                    document.getElementById('output1').src = `/images/profile/profile.png`
                                });


                            $('select').selectpicker('refresh');
                            $("#vision").modal();

                            e.stopPropagation()
                        });
                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
                            if (action == 'update')
                                Id = data.id
                            document.getElementById('Amount').value = data.amount
                            document.getElementById('UnitCost').value = data.unitCost
                            document.getElementById('InputType').value = data.inputType
                            document.getElementById('TradeMark').value = data.tradeMark
                            document.getElementById('Exemplar').value = data.exemplar
                            document.getElementById('Year').value = data.year
                            document.getElementById('Serial').value = data.serial
                            document.getElementById('Color').value = data.color
                            document.getElementById('BN').value = data.bn
                            document.getElementById('Chassis').value = data.chassis
                            document.getElementById('LicensePlate').value = data.licensePlate
                            document.getElementById('Race').value = data.race
                            document.getElementById('Classification').value = data.classificationID
                            document.getElementById('Departament').value = data.departamentID
                            document.getElementById('GroupProperty').value = data.groupPropertyID
                            document.getElementById('Province').value = data.provinceID
                            document.getElementById('Type').value = data.typeID
                            document.getElementById('TypeProperty').value = data.typePropertyID
                            document.getElementById('Unit').value = data.unitID
                            document.getElementById('ConditionActive').value = data.conditionActive
                            var descriptionID = data.descriptionID

                            var select = document.getElementById('Description')
                            axios.get(`${url}/CEADescription/GetClassification/${data.classificationID}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    removeOptions(select)
                                    var data = res.data;
                                    for (var i = 0; i < data.length; i++) {
                                        var opt = data[i].name
                                        var option = document.createElement("option");
                                        option.textContent = opt;
                                        option.value = data[i].id;
                                        select.appendChild(option);
                                    }
                                    var opt = 'OTROS'
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = '-1';
                                    select.appendChild(option);
                                    $('#Description').selectpicker('refresh');
                                    document.getElementById('Description').value = descriptionID
                                    $('select').selectpicker('refresh');
                                    $("#edition").modal();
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

                            axios.get(`${url}/CEAEquipment/GetPhoto/${data.id}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    Photo = document.getElementById('output')
                                    Photo.src = ''
                                    Photo.src = res.data.photo;
                                })
                                .catch(function (error) {
                                    document.getElementById('output').src = `/images/profile/profile.png`
                                });

                            e.stopPropagation()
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

        function pdf() {
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Times-Roman");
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
            doc.text(350, y = y + 30, "Matriz de Reporte");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Times-Roman" },
                theme: 'grid',

                headStyles: {
                    halign: 'center'
                },
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`Matriz de Reporte.pdf`);
        }


        function save() {
            waiting()
            Photo = new Image()
            Photo = document.getElementById('output');

            //Recuerda Siempre cambiar el Src
            if (Photo.src == `${window.location.origin}/images/profile/profile.png`) {
                Photo = ""
            } else {
                Photo = Img(Photo)
            }
            var DescriptionID = confirmName(document.getElementById('Description').value, 'Description', 'DescriptionInput')
            var Amount = +document.getElementById('Amount').value
            var UnitCost = +document.getElementById('UnitCost').value
            var InputType = document.getElementById('InputType').value
            var TradeMark = document.getElementById('TradeMark').value
            var Exemplar = document.getElementById('Exemplar').value
            var Year = document.getElementById('Year').value
            var Serial = document.getElementById('Serial').value
            var Color = document.getElementById('Color').value
            var BN = document.getElementById('BN').value
            var Chassis = document.getElementById('Chassis').value
            var LicensePlate = document.getElementById('LicensePlate').value
            var Race = document.getElementById('Race').value
            var ClassificationID = +document.getElementById('Classification').value
            var ConditionActive = document.getElementById('ConditionActive').value
            var DepartamentID = +document.getElementById('Departament').value
            var GroupPropertyID = +document.getElementById('GroupProperty').value
            var ProvinceID = +document.getElementById('Province').value
            var TypeID = +document.getElementById('Type').value
            var TypePropertyID = +document.getElementById('TypeProperty').value
            var UnitID = +document.getElementById('Unit').value
            var Classifications = nameC(document.getElementById('Classification'))
            var Departaments = nameC(document.getElementById('Departament'))
            var GroupPropertys = nameC(document.getElementById('GroupProperty'))
            var Provinces = nameC(document.getElementById('Province'))
            var Types = nameC(document.getElementById('Type'))
            var TypePropertys = nameC(document.getElementById('TypeProperty'))
            var Units = nameC(document.getElementById('Unit'))
            var Descriptions = nameC(document.getElementById('Description'))

            switch (true) {
                case ClassificationID == '' || DescriptionID == '':
                    swal({
                        title: "Valor Nulo",
                        text: "Los * señalados son campos obligatorios",
                        icon: "warning",
                    });
                    break;
                default:
                    if (document.getElementById('DescriptionInput').value == '' || document.getElementById('DescriptionInput').value == null) {
                        axios.put(`${url}/CEAEquipment/Put/${Id}`, {
                            ID: Id,
                            DescriptionID: +document.getElementById('Description').value,
                            Amount: Amount,
                            UnitCost: UnitCost,
                            InputType: InputType,
                            Amount: Amount,
                            TradeMark: TradeMark,
                            Exemplar: Exemplar,
                            Year: Year,
                            Serial: Serial,
                            Color: Color,
                            BN: BN,
                            Chassis: Chassis,
                            LicensePlate: LicensePlate,
                            Race: Race,
                            Photo: Photo,
                            ClassificationID: ClassificationID,
                            DepartamentID: DepartamentID,
                            GroupPropertyID: GroupPropertyID,
                            ProvinceID: ProvinceID,
                            TypeID: TypeID,
                            TypePropertyID: TypePropertyID,
                            Descriptions: Descriptions,
                            UnitID: UnitID,
                            Classifications: Classifications,
                            Departaments: Departaments,
                            GroupPropertys: GroupPropertys,
                            Provinces: Provinces,
                            Types: Types,
                            TypePropertys: TypePropertys,
                            Units: Units,
                            ConditionActive: ConditionActive,
                            Date: new Date(),
                            User: localStorage.getItem('User')
                        }).then(function (response) {

                            //Refresca Tabla
                            refreshTable('table', `${url}/CEAEquipment/Get`)

                            //Ocultar Modal
                            $("#edition").modal('hide');

                            //Alerta 
                            swal({
                                title: "Activo Editado",
                                icon: "success",
                                buttons: false,
                                timer: 2000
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
                    } else {
                        axios.get(`${url}/CEADescription/GetID/${document.getElementById('DescriptionInput').value}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                DescriptionID = res.data
                                axios.put(`${url}/CEAEquipment/Put/${Id}`, {
                                    ID: Id,
                                    DescriptionID: +DescriptionID,
                                    Amount: Amount,
                                    UnitCost: UnitCost,
                                    InputType: InputType,
                                    Amount: Amount,
                                    TradeMark: TradeMark,
                                    Exemplar: Exemplar,
                                    Year: Year,
                                    Serial: Serial,
                                    Color: Color,
                                    BN: BN,
                                    Chassis: Chassis,
                                    LicensePlate: LicensePlate,
                                    Race: Race,
                                    Photo: Photo,
                                    Descriptions: document.getElementById('DescriptionInput').value,
                                    ClassificationID: ClassificationID,
                                    DepartamentID: DepartamentID,
                                    GroupPropertyID: GroupPropertyID,
                                    ProvinceID: ProvinceID,
                                    TypeID: TypeID,
                                    TypePropertyID: TypePropertyID,
                                    UnitID: UnitID,
                                    Classifications: Classifications,
                                    Departaments: Departaments,
                                    GroupPropertys: GroupPropertys,
                                    Provinces: Provinces,
                                    Types: Types,
                                    TypePropertys: TypePropertys,
                                    Units: Units,
                                    ConditionActive: ConditionActive,
                                    Date: new Date(),
                                    User: localStorage.getItem('User')
                                }).then(function (response) {

                                    //Refresca Tabla
                                    refreshTable('table', `${url}/CEAEquipment/Get`)

                                    //Ocultar Modal
                                    $("#edition").modal('hide');

                                    //Alerta 
                                    swal({
                                        title: "Activo Editado",
                                        icon: "success",
                                        buttons: false,
                                        timer: 2000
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
                            }).catch(function (error) {
                                axios.post(`${url}/CEADescription/Post`, {
                                    Name: document.getElementById('DescriptionInput').value,
                                    ClassificationID: +ClassificationID,
                                }).then(function (response) {
                                    DescriptionID = response.data
                                    save()
                                }).catch(function (error) {
                                    if (error.response) {
                                        swal({
                                            title: "Error de Connection",
                                            text: "Contactarse con Mesa de Ayuda",
                                            icon: "error",
                                        });
                                    }
                                });
                            });
                    }
                    break;
            }
        }

        function confirmName(Data, RealData, DataInput) {
            if (Data == '-1') {
                return document.getElementById(DataInput).value
            } else {
                var x = document.getElementById(RealData);
                var i = x.selectedIndex;
                return x.options[i].text
            }
        }

        function nameC(RealData) {
            if (RealData.value == '') {
                return '';
            }
            else {
                var x = RealData;
                var i = x.selectedIndex;
                return x.options[i].text
            }
        }

        document.getElementById('Classification').addEventListener("change", function (event) {
            var ClassificationID = document.getElementById('Classification')
            var select = document.getElementById('Description')
            axios.get(`${url}/CEADescription/GetClassification/${ClassificationID.value}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    var opt = 'OTROS'
                    var option = document.createElement("option");
                    option.textContent = opt;
                    option.value = '-1';
                    select.appendChild(option);
                    $('#Description').selectpicker('refresh');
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

        })

        document.getElementById('Description').addEventListener("change", function (event) {
            if (document.getElementById('Description').value == '-1') {
                AddDescription.hidden = false
            }
            else {
                AddDescription.hidden = true
            }

        })

        function removeOptions(selectElement) {
            var i, L = selectElement.options.length - 1;
            for (i = L; i >= 1; i--) {
                selectElement.remove(i);
            }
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

        function clean() {
            Id = 0
            Classification()
            Origins()
            refreshTable('table', `${url}/CEAEquipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            $('select').val('');
            $('#Classification').selectpicker('refresh');
            $('#Description').selectpicker('refresh');
            $('#Origin').selectpicker('refresh');
            $('#Status').selectpicker('refresh');
            AddOrigin.hidden = true
            AddDescription.hidden = true
        }

        function refreshTable(tableId, urlData) {
            axios.get(`${urlData}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var json = res.data
                    table = $(tableId).dataTable();
                    oSettings = table.fnSettings();

                    table.fnClearTable(this);

                    for (var i = 0; i < json.length; i++) {
                        table.oApi._fnAddData(oSettings, json[i]);
                    }

                    oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                    table.fnDraw();
                });
        }

        function Classification() {
            var select = document.getElementById("Classification");
            axios.get(`${url}/CEAClassification/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    $('#Classification').selectpicker('refresh');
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

        function Types() {
            var select = document.getElementById("Type");
            axios.get(`${url}/CEAType/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#Type').selectpicker('refresh');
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

        function TypesProperty() {
            var select = document.getElementById("TypeProperty");
            axios.get(`${url}/CEATypeProperty/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#TypeProperty').selectpicker('refresh');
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

        function GroupProperty() {
            var select = document.getElementById("GroupProperty");
            axios.get(`${url}/CEAGroupProperty/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#GroupProperty').selectpicker('refresh');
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

        function Departaments() {
            var select = document.getElementById("Departament");
            axios.get(`${url}/CEADepartament/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#Departament').selectpicker('refresh');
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

        function Provinces() {
            var select = document.getElementById("Province");
            axios.get(`${url}/CEAProvince/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#Province').selectpicker('refresh');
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

        function Unit() {
            var select = document.getElementById("Unit");
            axios.get(`${url}/CEAUnit/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    select.appendChild(option);
                    $('#Unit').selectpicker('refresh');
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

        //Cargar el Valor de la Photo
        var loadFile = function (event) {
            var photo = document.getElementById('output');
            photo.src = URL.createObjectURL(event.target.files[0]);
        };

        //Function Convertir Photo en Base64
        function Img(Photo) {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            // Set width and height
            canvas.width = Photo.naturalWidth;
            canvas.height = Photo.naturalHeight;
            // Draw the photo
            ctx.drawImage(Photo, 0, 0);
            var dataURL = canvas.toDataURL("photo/png");
            Photo = dataURL.replace(/^data:photo\/(png|jpg);base64,/, "")
            return Photo
        }

        //Eliminar Photo
        function deletePhoto() {
            document.getElementById('output').src = `/images/profile/profile.png`
        }
        break;
}