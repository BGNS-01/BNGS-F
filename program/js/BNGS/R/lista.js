
switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;
    default:

        security()

        /* Variables */
        var Obligacion = document.getElementsByClassName('Obligacion')
        var ProvinciaOficio;
        var SectorOficio;
        var TipoMensuraOficio;
        var ValorMensuraOficio;
        var DCOficio;
        var SolarOficio;
        var Nombre;
        var Apellido;
        var IdUsuario;
        var CorreoInstitucional;
        var Posicion
        var TipodeUsuario
        var Departamento
        var Clave
        var Estado

        /* Tipo de Mensura */
        function TipoMensura() {
            var Mensura = document.getElementById("Mensura").value
            var ValorMensura = document.getElementById("ValorMensura");
            var MensuraTitle = document.getElementById("MensuraTitle")
            if (Mensura == "Parcela") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`

            }
            else if (Mensura == "Manzana") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = "01"

                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "Porcion") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "Posicional") {
                ValorMensura.type = 'number'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = ''
                document.getElementById('NumTitulo').style.display = 'none'
                document.getElementById('DateTitulo').style.display = 'none'
                document.getElementById('labelTitulo').style.display = 'none'
                document.getElementById('labelMatricula').style.display = ''
                document.getElementById('labelFecha').style.display = 'none'
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "") {
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                document.getElementById("Dc").readOnly = false
                document.getElementById("Dc").value = ""
            }
        }

        // Función Tabla de Datos
        function listar() {
            axios.get(url + '/Lugars', {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        $(document).ready(function () {
                            var myTable = $('#table').DataTable({
                                data: res.data,
                                columns: [
                                    //Data con dependencia
                                    {
                                        data: null,
                                        className: "center",
                                        defaultContent: "<div style=\"text-align: center\"> <button id=\"reporte\" title=\"Realizar Reporte\" class=\"btn btn-primary\">Reporte </button> <button id=\"oficio\" title=\"Realizar Oficio\" class=\"btn btn-success\">Oficio</button></div>"
                                    },
                                    { data: 'idLugar', "visible": false },
                                    { data: 'estado' },
                                    { data: 'provincia' },
                                    { data: 'municipio' },
                                    { data: 'seccion' },
                                    { data: 'barrio' },
                                    { data: 'paraje' },
                                    { data: 'sector' },
                                    { data: 'edificacion1' },
                                    { data: 'tipoEdificacion' },
                                    { data: 'mst2' },
                                    { data: 'terreno1' },
                                    { data: 'mst2' },
                                    { data: 'tipoMensura' },
                                    { data: 'valorMensura' },
                                    { data: 'dc' },
                                    { data: 'unidad' },
                                    { data: 'matricula' },
                                    { data: 'area' },
                                    { data: 'solar' },
                                    { data: 'costoEstimado' },
                                    { data: 'x' },
                                    { data: 'y' },
                                    { data: 'origenDerecho' },
                                    { data: 'estatus' },
                                    { data: 'numTitulo' },
                                    { data: 'dateTitulo' },
                                    { data: 'contrato' },
                                    { data: 'area' },
                                    { data: 'ocupacion' },
                                    { data: 'reporte' },
                                    { data: 'fechaInicio' },
                                    { data: 'fechaConclusion' },
                                    { data: 'usoRecomendado' },
                                    { data: 'comentarios' },
                                ],

                                aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],

                                // Ordenar de Manera Ascedente
                                order: [[1, 'desc']],

                                //Cambia a español el API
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
                            //Tomar datos de fila especifica
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = myTable.row($(this).parents('tr')).data();
                                if (action == 'reporte') {
                                    //localStorage.setItem('IdLugar', data.idLugar)
                                    debugger;
                                    localStorage.setItem('IdPdf', data.idLugar)
                                    localStorage.setItem('IdLugar', data.idPdf)
                                    localStorage.setItem('Provincia', data.provincia)
                                    localStorage.setItem('Municipio', data.municipio)
                                    localStorage.setItem('Sector', data.sector)
                                    localStorage.setItem('TipoMensura', data.tipoMensura)
                                    localStorage.setItem('ValorMensura', data.valorMensura)
                                    localStorage.setItem('Dc', data.dc)
                                    if (!data.area) {
                                        localStorage.setItem('Area', data.solar)
                                    } else if (data.area) {
                                        localStorage.setItem('Area', data.area)
                                    }
                                    localStorage.setItem('Estatus', data.estatus)
                                    localStorage.setItem('CostoEstimado', data.costoEstimado)
                                    localStorage.setItem('Ocupacion', data.ocupacion)
                                    localStorage.setItem('UsoRecomendado', data.usoRecomendado)
                                    localStorage.setItem('FechaInicio', data.fechaInicio)
                                    localStorage.setItem('FechaConclusion', data.fechaConclusion)
                                    window.location.replace('Rreporte.html')

                                }
                                else if (action == "oficio") {
                                    $("#oficioModal").modal();
                                    ProvinciaOficio = data.provincia
                                    SectorOficio = data.sector
                                    TipoMensuraOficio = data.tipoMensura
                                    ValoMensuraOficio = data.valorMensura
                                    DCOficio = data.dc
                                    SolarOficio = data.solar
                                    e.stopPropagation()
                                }

                            });

                            // Al hace click en la fila
                            $('#table tbody').on('click', 'tr', function () {
                                var data = myTable.row(this).data();
                                $("#myModal").modal();
                                /* Información Lugar */
                                Obligacion[0].hidden = true
                                Obligacion[1].hidden = true
                                Obligacion[2].hidden = true
                                Obligacion[3].hidden = true
                                Obligacion[4].hidden = true
                                Obligacion[5].hidden = true
                                Obligacion[6].hidden = true
                                Obligacion[7].hidden = true
                                Obligacion[8].hidden = true

                                /* Valores en inputs */
                                document.getElementById("IdLugar").value = data.idLugar;
                                document.getElementById("IdEdificacion").value = data.idEdificacion;
                                document.getElementById("IdTerreno").value = data.idTerreno;
                                document.getElementById("Provincia").value = data.provincia;
                                var lookup = {
                                    '': [
                                        'Seleccione la Provincia'
                                    ],
                                    'Santo Domingo': [
                                        'Seleccione un Municipio',
                                        'Santo Domingo Este',
                                        'Boca Chica',
                                        'Los Alcarizos',
                                        'Pedro Brand',
                                        'San Antonio de La Guerra',
                                        'Santo Domingo Norte',
                                        'Santo Domingo Oeste'],

                                    'Distrito Nacional': [
                                        'Seleccione un Municipio',
                                        'Distrito Nacional'],

                                    'Santiago': [
                                        'Seleccione un Municipio',
                                        'Santiago',
                                        'Bisono',
                                        'Janico',
                                        'Licey al Medio',
                                        'Puñal',
                                        'Sabana Iglesia',
                                        'San Jose de las Matas',
                                        'Tamobil',
                                        'Villa Gonzalez'],

                                    'San Cristobal': [
                                        'Seleccione un Municipio',
                                        'San Cristobal',
                                        'Bajos de Haina',
                                        'Cambita Garabito',
                                        'Los Cacaos',
                                        'Hatillo',
                                        'Sabana Grande de Palenque',
                                        'San Gregorio de Nigua',
                                        'Villa Altagracia',
                                        'Yaguate'],

                                    'La Vega': [
                                        'Seleccione un Municipio',
                                        'La Concepcion de La Vega',
                                        'Constanza',
                                        'Jarabacoa',
                                        'Jima Abajo'],

                                    'Puerto Plata': [
                                        'Seleccione un Municipio',
                                        'Puerto Plata',
                                        'Altania',
                                        'Guananico',
                                        'Imbert',
                                        'Los Hidalgos',
                                        'Luperon',
                                        'Sosua',
                                        'Villa Isabela',
                                        'Villa Montellano'],

                                    'Puerto Plata': [
                                        'Seleccione un Municipio',
                                        'Puerto Plata',
                                        'Altania',
                                        'Guananico',
                                        'Imbert',
                                        'Los Hidalgos',
                                        'Luperon',
                                        'Sosua',
                                        'Villa Isabela',
                                        'Villa Montellano'],

                                    'Samana': [
                                        'Seleccione un Municipio',
                                        'Samana',
                                        'Las Terrenas',
                                        'Sanchez'],

                                    'San Jose de Ocoa': [
                                        'Seleccione un Municipio',
                                        'San Jose de Ocoa',
                                        'Rancho Arriba',
                                        'Sabana Larga'],

                                    'San Juan': [
                                        'Seleccione un Municipio',
                                        'San Juan de La Maguana',
                                        'Bohechio',
                                        'El Cercado',
                                        'Juan de Herrera',
                                        'Las Matas de Farfan',
                                        'Vallejuelo'],

                                    'San Pedro de Macoris': [
                                        'Seleccione un Municipio',
                                        'San Pedro de Macoris',
                                        'Consuelo',
                                        'Guayacanes',
                                        'Quisqueya',
                                        'Ramon Santana',
                                        'San Jose de los Llanos'],

                                    'Sanchez Ramirez': [
                                        'Seleccione un Municipio',
                                        'Cotui',
                                        'Cevicos',
                                        'Fantino',
                                        'La Mata'],

                                    'Peravia': [
                                        'Seleccione un Municipio',
                                        'Bani',
                                        'Nizao'],

                                    'Pedernales': [
                                        'Seleccione un Municipio',
                                        'Pedernales',
                                        'Oviedo'],

                                    'Monte Plata': [
                                        'Seleccione un Municipio',
                                        'Monte Plata',
                                        'Bayaguana',
                                        'Peralvillo',
                                        'Sabana Grande de Boya',
                                        'Yamasa'],

                                    'Monte Cristi': [
                                        'Seleccione un Municipio',
                                        'Montecristi',
                                        'Castañuela',
                                        'Guayubin',
                                        'Las Matas de Santa Cruz',
                                        'Pepillo Salcedo',
                                        'Villa Vasquez'],

                                    'Monseñor Nouel': [
                                        'Seleccione un Municipio',
                                        'Bonao',
                                        'Maimon',
                                        'Piedra Blanca'],

                                    'Maria Trinidad Sanchez': [
                                        'Seleccione un Municipio',
                                        'Nagua',
                                        'Cabrera',
                                        'El Factor',
                                        'Rio San Juan'],

                                    'La Romana': [
                                        'Seleccione un Municipio',
                                        'La Romana',
                                        'Guaymate',
                                        'Villa Hermosa'],

                                    'La Altagracia': [
                                        'Seleccione un Municipio',
                                        'Higuey',
                                        'San Rafael del Yuma'],

                                    'Azua': [
                                        'Seleccione un Municipio',
                                        'Azua de Compostela',
                                        'Estebania',
                                        'Guayabal',
                                        'Las Charchas',
                                        'Las Yayas De Viajama',
                                        'Padre Las Casas',
                                        'Peralta',
                                        'Pueblo Viejo',
                                        'Sabana Yegua',
                                        'Tabara Arri'],

                                    'Bahoruco': [
                                        'Seleccione un Municipio',
                                        'Neiba',
                                        'Galvan',
                                        'Los Rios',
                                        'Tamayo',
                                        'Villa Jaragua'],

                                    'Barahona': [
                                        'Seleccione un Municipio',
                                        'Barahona',
                                        'Cabral',
                                        'El Peñon',
                                        'Enriquillo',
                                        'Fundacion',
                                        'Jaquimeyes',
                                        'La Cienaga',
                                        'Las Salinas',
                                        'Paraiso',
                                        'Polo',
                                        'Vicente Noble'],

                                    'Dajabon': [
                                        'Seleccione un Municipio',
                                        'Dajabon',
                                        'El Pino',
                                        'Loma de Cabrea',
                                        'Partido',
                                        'Restauracion'],

                                    'Duarte': [
                                        'Seleccione un Municipio',
                                        'San Francisco de Macoris',
                                        'Arenoso',
                                        'Castillo',
                                        'Eugenio Maria de Hostos',
                                        'Las Guaranas',
                                        'Pimentel',
                                        'Villa Riva'],

                                    'El Seibo': [
                                        'Seleccione un Municipio',
                                        'El Seibo',
                                        'Miches'],

                                    'Elias Piña': [
                                        'Seleccione un Municipio',
                                        'Comendador',
                                        'Banica',
                                        'El Llano',
                                        'Hondo Valle',
                                        'Juan Santiago',
                                        'Pedro Santana'],

                                    'Espaillat': [
                                        'Seleccione un Municipio',
                                        'Moca',
                                        'Cayetano Germosen',
                                        'Gaspar Hernandez',
                                        'Jamao del Norte'],

                                    'Hato Mayor': [
                                        'Seleccione un Municipio',
                                        'Hato Mayor del Rey',
                                        'El Valle',
                                        'Sabana de la Mar'],

                                    'Hermanas Mirabal': [
                                        'Seleccione un Municipio',
                                        'Salcedo',
                                        'Tenares',
                                        'Villa Tapia'],

                                    'Independencia': [
                                        'Seleccione un Municipio',
                                        'Jimani',
                                        'Cristobal',
                                        'Duverge',
                                        'La Descubierta',
                                        'Mella',
                                        'Postrer Rio'],

                                    'Santiago Rodriguez': [
                                        'Seleccione un Municipio',
                                        'San Ignacio de Sabaneta',
                                        'Los Almacigos',
                                        'Moncion'],

                                    'Valverde': [
                                        'Seleccione un Municipio',
                                        'Mao',
                                        'Esperanza',
                                        'Laguna Salada'],
                                };
                                if (document.getElementById("Provincia").value) {
                                    //Selecciona el valor de Provincia
                                    var selectValue = document.getElementById("Provincia").value;
                                    // Limpiando los valores de Municipio
                                    $('#Municipio').empty();
                                    for (i = 0; i < lookup[selectValue].length; i++) {
                                        $('#Municipio').append($("<option value='" + lookup[selectValue][i] + "'>" + lookup[selectValue][i] + "</option>"))
                                    }
                                    //Actualiza los datos del Id Municipio
                                    document.getElementById("Municipio").value = data.municipio;
                                    $('#Municipio').selectpicker('refresh');

                                }
                                $('#Provincia').on('changed.bs.select', function () {
                                    // Set selected option as variable
                                    var selectValue = $(this).val();
                                    // Empty the target field
                                    $('#Municipio').empty();

                                    // For each chocie in the selected option
                                    for (i = 0; i < lookup[selectValue].length; i++) {
                                        // Output choice in the target field
                                        //aqui no lo puedes hacer asi, es inicializar el input
                                        //si no me equivoco segun vi en la documentacion es .selectalgo(data: []) algo asi // seguro es selectpicker creo exacto confirmemeso en la documentacion
                                        $('#Municipio').append($("<option value='" + lookup[selectValue][i] + "'>" + lookup[selectValue][i] + "</option>"))
                                    }

                                    $('#Municipio').selectpicker('refresh');
                                });

                                document.getElementById("Seccion").value = data.seccion;
                                document.getElementById("Barrio").value = data.barrio;
                                document.getElementById("Paraje").value = data.paraje;
                                document.getElementById("Sector").value = data.sector;
                                document.getElementById("IdEdificacion").value = data.idEdificacion;
                                document.getElementById("TipoEdificacion").value = data.tipoEdificacion;
                                document.getElementById("Mst2Edi").value = data.mst2;
                                document.getElementById("IdTerreno").value = data.idTerreno;
                                document.getElementById("IdUsuarioCreaL").value = data.idUsuarioCreaL;
                                document.getElementById("IdUsuarioCreaE").value = data.idUsuarioCreaE;
                                document.getElementById("IdUsuarioCreaT").value = data.idUsuarioCreaT;
                                document.getElementById("FechaCreaL").value = data.fechaCreaL;
                                document.getElementById("FechaCreaE").value = data.fechaCreaE;
                                document.getElementById("FechaCreaT").value = data.fechaCreaT;
                                document.getElementById("Mst2Terr").value = data.mst2;
                                document.getElementById("Estado").value = data.estado;
                                $('select').selectpicker('refresh');
                                /* Información Mensura */
                                document.getElementById("IdParcela").value = data.idParcela;
                                var ValorMensura = document.getElementById("ValorMensura");
                                var MensuraTitle = document.getElementById("MensuraTitle")
                                document.getElementById("Matricula").value = data.matricula;

                                if (data.tipoMensura == 'Parcela') {
                                    document.getElementById('Mensura').value = 'Parcela'
                                    $('#Mensura').selectpicker('refresh');
                                    ValorMensura.type = 'text'
                                    ValorMensura.value = data.valorMensura
                                    document.getElementById("Dc").value = data.dc
                                    document.getElementById("Dc").readOnly = false
                                    MensuraTitle.innerHTML = `Número de Parcela`

                                }
                                else if (data.tipoMensura == 'Manzana') {
                                    document.getElementById('Mensura').value = 'Manzana'
                                    $('#Mensura').selectpicker('refresh');
                                    ValorMensura.type = 'text'
                                    ValorMensura.value = data.valorMensura
                                    document.getElementById("Dc").value = data.dc

                                    MensuraTitle.innerHTML = `Número de Manzana`
                                }
                                else if (data.tipoMensura == 'Porcion') {
                                    document.getElementById('Mensura').value = 'Porcion'
                                    $('#Mensura').selectpicker('refresh');
                                    ValorMensura.type = 'text'
                                    ValorMensura.value = data.valorMensura
                                    document.getElementById("Dc").value = data.dc
                                    document.getElementById("Dc").readOnly = false
                                    MensuraTitle.innerHTML = `Número de Porcion`
                                }
                                else if (data.tipoMensura == 'Posicional') {
                                    document.getElementById('Mensura').value = 'Posicional'
                                    $('#Mensura').selectpicker('refresh');
                                    ValorMensura.type = 'number'
                                    ValorMensura.value = data.valorMensura
                                    document.getElementById("Dc").value = data.dc
                                    document.getElementById("Dc").readOnly = false
                                    MensuraTitle.innerHTML = `Número de Posicional`
                                }

                                document.getElementById("CostoEstimado").value = data.costoEstimado;
                                document.getElementById("UnidadNum").value = data.unidadNum;
                                if (data.tipoUnidad == 'Mt2') {
                                    document.getElementById("TipoUnidad").value = 'Mt2';
                                    $('#TipoUnidad').selectpicker('refresh');
                                }
                                else if (data.tipoUnidad == 'Tarja') {
                                    document.getElementById("TipoUnidad").value = 'Tarja';
                                    $('#TipoUnidad').selectpicker('refresh');

                                }
                                else if (data.tipoUnidad == 'Hectáreas') {
                                    document.getElementById("TipoUnidad").value = 'Hectáreas';
                                    $('#TipoUnidad').selectpicker('refresh');

                                }
                                document.getElementById("AreaParcela").value = data.area;
                                document.getElementById("X").value = data.x;
                                document.getElementById("IdCoordenadas").value = data.idCoordenadas;
                                document.getElementById("Y").value = data.y;
                                document.getElementById("Solar").value = data.solar;
                                document.getElementById("IdUsuarioCreaM").value = data.idUsuarioCreaM;
                                document.getElementById("FechaCreaM").value = data.fechaCreaM;

                                /* Información Derecho */
                                document.getElementById("IdDerecho").value = data.idDerecho;
                                document.getElementById("OrigenDerecho").value = data.origenDerecho;
                                document.getElementById("Estatus").value = data.estatus;
                                document.getElementById("NumTitulo").value = data.numTitulo;
                                document.getElementById("DateTitulo").value = data.dateTitulo;
                                document.getElementById("Matricula").value = data.matricula;
                                document.getElementById("Contrato").value = data.contrato;
                                document.getElementById("IdUsuarioCreaD").value = data.idUsuarioCreaD;
                                document.getElementById("FechaCreaD").value = data.fechaCreaD;

                                /* Información Situación */
                                document.getElementById("IdSituacion").value = data.idSituacion;
                                document.getElementById("Ocupacion").value = data.ocupacion;
                                if (data.area == 'Ocupado') {
                                    document.getElementById("Disponible").checked = false;
                                    document.getElementById("Ocupado").checked = true;
                                }
                                else if (data.area == 'Ocupado') {
                                    document.getElementById("Ocupado").checked = true;
                                }

                                if (data.reporte == 'Informe') {
                                    document.getElementById("Informe").checked = true;
                                }
                                else if (data.reporte == 'Solicitud') {
                                    document.getElementById("Solicitud").checked = true;
                                }
                                else if (data.reporte == 'Oficio') {
                                    document.getElementById("Oficio").checked = true;
                                }


                                document.getElementById("Comentario").value = data.comentarios;
                                document.getElementById("UsoRecomendado").value = data.usoRecomendado;



                                document.getElementById("FechaInicio").value = data.fechaInicio;
                                document.getElementById("FechaConclusion").value = data.fechaConclusion;
                                document.getElementById("IdUsuarioCreaS").value = data.idUsuarioCreaS;
                                document.getElementById("FechaCreaS").value = data.fechaCreaS;

                                document.getElementById("IdAuditoria").value = data.auditoria[0].idAuditoria;
                                document.getElementById("FechaCrea").value = data.auditoria[0].fechaCrea;
                                document.getElementById("UsuarioCrea").value = data.auditoria[0].usuarioCrea;


                                $('select').selectpicker('refresh');
                                e.stopPropagation()

                            });

                        });
                    }

                });

        }

        //Actualiza los datos de la Tabla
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

        //Funcion editar los Valores
        function editarFormulario() {
            //Valor Falso 
            var isMobile = false;

            //Confimarción del Dispositivo
            if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
                || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0, 4))) isMobile = true;

            //Edicion Lugar
            var IdLugar = + document.getElementById("IdLugar").value;
            var Provincia = document.getElementById("Provincia").value;
            var Municipio = document.getElementById('Municipio').value;
            var Seccion = document.getElementById("Seccion").value;
            var Barrio = document.getElementById("Barrio").value;
            var Paraje = document.getElementById("Paraje").value;
            var Sector = document.getElementById("Sector").value;
            var Estado = document.getElementById("Estado").value;
            var IdUsuarioCreaL = document.getElementById("IdUsuarioCreaL").value;
            var FechaCreaL = document.getElementById("FechaCreaL").value;
            var IdUsuarioModificaL = localStorage.getItem('Usuario');
            var FechaModificaL = new Date().toLocaleString()
            if (isMobile == false) {
                var EquipoL = 'Computadora'
            } else {
                var EquipoL = 'Mobile'
            }

            /*Información de Terreno*/
            var IdTerreno = + document.getElementById("IdTerreno").value;
            var Terreno1;
            var Mst2Terr = + document.getElementById("Mst2Terr").value;
            if (Mst2Terr) {
                Terreno1 = 'Si'
            } else {
                Terreno1 = 'No'
            }
            var IdUsuarioCreaT = document.getElementById("IdUsuarioCreaT").value;
            var FechaCreaT = document.getElementById("FechaCreaT").value;
            var IdUsuarioModificaT = localStorage.getItem('Usuario');
            var FechaModificaT = new Date().toLocaleString()
            var EquipoT = EquipoL;

            /*Información de Edificación*/
            var IdEdificacion = + document.getElementById("IdEdificacion").value;
            var Edificacion1;
            var TipoEdificacion = document.getElementById("TipoEdificacion").value;
            var Mst2Edi = + document.getElementById("Mst2Edi").value;
            if (TipoEdificacion) {
                Edificacion1 = 'Si'
            } else {
                Edificacion1 = 'No'
            }
            var IdUsuarioCreaE = document.getElementById("IdUsuarioCreaE").value;
            var FechaCreaE = document.getElementById("FechaCreaE").value;
            var IdUsuarioModificaE = localStorage.getItem('Usuario');
            var FechaModificaE = new Date().toLocaleString()
            var EquipoE = EquipoT;

            //Edicion Mensura
            var IdParcela = + document.getElementById("IdParcela").value;
            var IdCoordenadas = + document.getElementById("IdCoordenadas").value;
            var TipoMensura = document.getElementById("Mensura").value;
            var ValorMensura = document.getElementById("ValorMensura").value;
            var Dc = document.getElementById("Dc").value;
            var UnidadNum = + document.getElementById("UnidadNum").value;
            var Matricula = + document.getElementById("Matricula").value;
            var CostoEstimado = document.getElementById('CostoEstimado').value;
            var Contrato = document.getElementById('Contrato').value
            var TipoUnidad = document.getElementById("TipoUnidad").value;
            var Unidad = UnidadNum + ' ' + TipoUnidad;
            var AreaParcela = document.getElementById("AreaParcela").value;
            var Solar = document.getElementById("Solar").value;
            var Estado = document.getElementById("Estado").value;
            var IdUsuarioCreaM = document.getElementById("IdUsuarioCreaM").value;
            var FechaCreaM = document.getElementById("FechaCreaM").value;
            var IdUsuarioModificaM = localStorage.getItem('Usuario');
            var FechaModificaM = new Date().toLocaleString()
            if (isMobile == false) {
                var EquipoM = 'Computadora'
            } else {
                var EquipoM = 'Mobile'
            }

            var X = document.getElementById("X").value;
            var Y = document.getElementById("Y").value;

            //Edicion Situacion
            var IdDerecho = + document.getElementById("IdDerecho").value;
            var OrigenDerecho = document.getElementById("OrigenDerecho").value;
            var Estatus = document.getElementById("Estatus").value;
            var NumTitulo = + document.getElementById("NumTitulo").value;
            var DateTitulo = document.getElementById("DateTitulo").value;
            var Estado = document.getElementById("Estado").value;
            var IdUsuarioCreaD = document.getElementById("IdUsuarioCreaD").value;
            var FechaCreaD = document.getElementById("FechaCreaD").value;
            var IdUsuarioModificaD = localStorage.getItem('Usuario');
            var FechaModificaD = new Date().toLocaleString()
            if (isMobile == false) {
                var EquipoD = 'Computadora'
            } else {
                var EquipoD = 'Mobile'
            }

            var IdSituacion = + document.getElementById("IdSituacion").value;
            var Area = document.querySelector('input[name="optradio"]:checked').value;
            var Reporte = document.querySelector('input[name="reporte"]:checked').value;
            var Comentario = document.getElementById("Comentario").value;
            var Ocupacion = document.getElementById("Ocupacion").value;
            var UsoRecomendado = document.getElementById("UsoRecomendado").value;
            var FechaInicio = document.getElementById("FechaInicio").value;
            var FechaConclusion = document.getElementById("FechaConclusion").value;
            var IdUsuarioCreaS = document.getElementById("IdUsuarioCreaS").value;
            var FechaCreaS = document.getElementById("FechaCreaS").value;
            var IdUsuarioModificaS = localStorage.getItem('Usuario');
            var FechaModificaS = new Date().toLocaleString()
            if (isMobile == false) {
                var EquipoS = 'Computadora'
            } else {
                var EquipoS = 'Mobile'
            }

            //Auditoria
            var FechaCrea = document.getElementById("FechaCrea").value;
            var UsuarioCrea = document.getElementById("UsuarioCrea").value;



            //Condición exite estado
            if (!Provincia || !Municipio || !Sector || !Estado || !TipoMensura || !ValorMensura || !OrigenDerecho || !Estatus || !Ocupacion) {
                Obligacion[0].hidden = false
                Obligacion[1].hidden = false
                Obligacion[2].hidden = false
                Obligacion[3].hidden = false
                Obligacion[4].hidden = false
                Obligacion[5].hidden = false
                Obligacion[6].hidden = false
                Obligacion[7].hidden = false
                Obligacion[8].hidden = false
            } else {

                swal({
                    title: 'Espere unos segundos...',
                    text: 'No haga click en la pantalla...',
                    icon: `success`,
                    buttons: false,

                })

                //Condición Editar
                axios.put(url + '/Lugars/' + IdLugar, {
                    IdLugar: IdLugar,
                    Provincia: Provincia,
                    Municipio: Municipio,
                    Seccion: Seccion,
                    Barrio: Barrio,
                    Paraje: Paraje,
                    Sector: Sector,
                    Estado: Estado,
                    IdUsuarioCreaL: IdUsuarioCreaL,
                    FechaCreaL: FechaCreaL,
                    IdUsuarioModificaL: IdUsuarioModificaL,
                    FechaModificaL: FechaModificaL,
                    EquipoL: EquipoL
                }).then(function (response) {
                    const xhr = new XMLHttpRequest();
                    xhr.open("POST", `${url}/Auditoria`)
                    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                    xhr.send(JSON.stringify({
                        IdLugar: IdLugar,
                        FechaCrea: FechaCrea,
                        FechaModifica: new Date().toLocaleString(),
                        Equipo: EquipoL,
                        UsuarioCrea: UsuarioCrea,
                        UsuarioModifica: localStorage.getItem('User'),
                        Provincia: Provincia,
                        Municipio: Municipio,
                        Seccion: Seccion,
                        Barrio: Barrio,
                        Paraje: Paraje,
                        Sector: Sector,
                        Edificacion: Edificacion1,
                        TipoEdificacion: TipoEdificacion,
                        Mst2Edi: Mst2Edi,
                        Terreno: Terreno1,
                        Mst2: Mst2Terr,
                        Estado: Estado,
                        TipoMensura: TipoMensura,
                        ValorMensura: ValorMensura,
                        Dc: Dc,
                        UnidadNum: UnidadNum,
                        TipoUnidad: TipoUnidad,
                        Matricula: Matricula,
                        Unidad: Unidad,
                        AreaMensura: +AreaParcela,
                        Solar: Solar,
                        CostoEstimado: CostoEstimado,
                        OrigenDerecho: OrigenDerecho,
                        Estatus: Estatus,
                        NumTitulo: NumTitulo,
                        DateTitulo: DateTitulo,
                        Area: Area,
                        Ocupacion: Ocupacion,
                        Reporte: Reporte,
                        Comentarios: Comentario,
                        UsoRecomendado: UsoRecomendado,
                        Estado: Estado,
                        FechaInicio: FechaInicio,
                        FechaConclusion: FechaConclusion,
                        X: +X,
                        Y: +Y
                    }));
                    xhr.onload = function () {
                        axios.put(url + '/Edificacions/' + IdEdificacion, {
                            IdEdificacion: IdEdificacion,
                            IdLugar: IdLugar,
                            Edificacion1: Edificacion1,
                            TipoEdificacion: TipoEdificacion,
                            Mst2: Mst2Edi,
                            Estado: Estado,
                            IdUsuarioCreaE: IdUsuarioCreaE,
                            FechaCreaE: FechaCreaE,
                            IdUsuarioModificaE: IdUsuarioModificaE,
                            FechaModificaE: FechaModificaE,
                            EquipoE: EquipoE
                        }).then(function (response) {
                            axios.put(url + '/Terrenoes/' + IdTerreno, {
                                IdTerreno: IdTerreno,
                                IdLugar: IdLugar,
                                Terreno1: Terreno1,
                                Mst2: Mst2Terr,
                                Estado: Estado,
                                IdUsuarioCreaT: IdUsuarioCreaT,
                                FechaCreaT: FechaCreaT,
                                IdUsuarioModificaT: IdUsuarioModificaT,
                                FechaModificaT: FechaModificaT,
                                EquipoT: EquipoT
                            }).then(function (response) {
                                axios.put(url + '/Mensuras/' + IdParcela, {
                                    IdParcela: IdParcela,
                                    IdLugar: IdLugar,
                                    TipoMensura: TipoMensura,
                                    ValorMensura: ValorMensura,
                                    Dc: Dc,
                                    UnidadNum: UnidadNum,
                                    TipoUnidad: TipoUnidad,
                                    Unidad: Unidad,
                                    Area: AreaParcela,
                                    Solar: Solar,
                                    CostoEstimado: CostoEstimado,
                                    Estado: Estado,
                                    Contrato: Contrato,
                                    IdUsuarioCreaM: IdUsuarioCreaM,
                                    FechaCreaM: FechaCreaM,
                                    IdUsuarioModificaM: IdUsuarioModificaM,
                                    FechaModificaM: FechaModificaM,
                                    EquipoM: EquipoM
                                }).then(function (response) {
                                    axios.put(url + '/Derechoes/' + IdDerecho, {
                                        IdDerecho: IdDerecho,
                                        IdLugar: IdLugar,
                                        OrigenDerecho: OrigenDerecho,
                                        Estatus: Estatus,
                                        NumTitulo: NumTitulo,
                                        Matricula: Matricula,
                                        DateTitulo: DateTitulo,
                                        Estado: Estado,
                                        IdUsuarioCreaD: IdUsuarioCreaD,
                                        FechaCreaD: FechaCreaD,
                                        IdUsuarioModificaD: IdUsuarioModificaD,
                                        FechaModificaD: FechaModificaD,
                                        EquipoD: EquipoD
                                    }).then(function (response) {
                                        axios.put(url + '/Situacions/' + IdSituacion, {
                                            IdSituacion: IdSituacion,
                                            IdLugar: IdLugar,
                                            Area: Area,
                                            Ocupacion: Ocupacion,
                                            Reporte: Reporte,
                                            Comentarios: Comentario,
                                            UsoRecomendado: UsoRecomendado,
                                            Estado: Estado,
                                            FechaInicio: FechaInicio,
                                            FechaConclusion: FechaConclusion,
                                            IdUsuarioCreaS: IdUsuarioCreaS,
                                            FechaCreaS: FechaCreaS,
                                            IdUsuarioModificaS: IdUsuarioModificaS,
                                            FechaModificaS: FechaModificaS,
                                            EquipoS: EquipoS
                                        }).then(function (response) {
                                            axios.put(url + '/Coordenadas/' + IdCoordenadas, {
                                                IdLugar: IdLugar,
                                                IdCoordenadas: IdCoordenadas,
                                                X: +X,
                                                Y: +Y
                                            }).then(function (response) {


                                                swal({
                                                    title: " Editado ",
                                                    text: "Formulario Editado Exitosamente!",
                                                    icon: "success",
                                                    buttons: false,
                                                    timer: 1000
                                                });
                                                refreshTable('table', url + '/Lugars')
                                                $('#myModal').modal('hide');

                                            })
                                        })
                                    })
                                })
                            })
                        })
                    }
                })
            }
        }

        /* Agregar Correo a Usuario */
        function guardarCorreo() {
            CorreoInstitucional = document.getElementById('CorreoInstitucional').value;
            axios.put(url + '/Registro/PutUsuarios/' + IdUsuario, {
                ID: IdUsuario,
                NombreInstitucion: 'DIRECCIÓN GENERAL DE BIENES NACIONALES',
                Direccion: 'AV. PEDRO HENRÍQUEZ UREÑA C/ PEDRO A. LLUBERES',
                Nombre: Nombre,
                Cargo: Posicion,
                Departamento: Departamento,
                CorreoInstitucional: CorreoInstitucional,
                Usuario: Usuario,
                TipoUsuario: TipodeUsuario,
                Estado: Estado
            }).then(function (response) {
                $("#correoModal").modal('hide');
                $("#oficioModal").modal('show');
            })
        }

        /* Enviar Correo Electronico */
        function realizarOficio() {
            var Titulo = document.getElementById('Titulo').value
            var Dirigidoa = document.getElementById('Dirigidoa').value
            var Asunto = document.getElementById('Asunto').value
            var NombrePropietario = document.getElementById('NombrePropietario').value
            var Correo = document.getElementById('Correo').value
            var Subject = document.getElementById('Subject').value
            var Contenido = document.getElementById('Contenido').value
            var Via = document.getElementById('Via').value
            var meses = new Array("Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre");
            var f = new Date();
            var Fecha = f.getDate() + " de " + meses[f.getMonth()] + " del " + f.getFullYear()

            const xhr = new XMLHttpRequest();
            xhr.open("GET", url + '/Registro/GetUsuarioAll/' + localStorage.getItem('User'));
            xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            xhr.send(JSON.stringify(localStorage.getItem('User')));
            xhr.onload = function () {
                var Datos = JSON.parse(xhr.response)
                CorreoInstitucional = Datos.correoInstitucional
                IdUsuario = Datos.id
                Nombre = Datos.nombre
                Posicion = Datos.Cargo
                TipodeUsuario = Datos.tipoUsuario
                Departamento = Datos.departamento
                Clave = Datos.clave
                Estado = Datos.estado
                Usuario = localStorage.getItem('User')

                if (CorreoInstitucional == "") {
                    $("#oficioModal").modal('hide');
                    $("#correoModal").modal();
                } else {
                    if (!Titulo || !Dirigidoa || !Asunto || !NombrePropietario || !Correo || !Subject || !Via) {
                        swal({
                            title: 'Espacios Vacíos',
                            text: 'Necesita rellenar todos los espacios',
                            icon: `warning`,
                        })
                    }
                    else {
                        swal({
                            title: 'Espere unos segundos...',
                            text: 'No haga click en la pantalla...',
                            icon: `success`,
                            buttons: false,

                        })

                        axios.post(url + '/Email', {
                            Usuario: localStorage.getItem('User'),
                            CorreoPersonal: CorreoInstitucional,
                            Nombre: Nombre,
                            Titulo: Titulo,
                            Dirigidoa: Dirigidoa,
                            Asunto: Asunto,
                            NombrePropietario: NombrePropietario,
                            Fecha: Fecha,
                            Correo: Correo,
                            Subject: Subject,
                            Contenido: Contenido,
                            Provincia: ProvinciaOficio,
                            Sector: SectorOficio,
                            Via: Via,
                            TipoMensura: TipoMensuraOficio,
                            Solar: SolarOficio,
                            ValorMensura: ValoMensuraOficio,
                            DC: DCOficio

                        }).then(function (response) {
                            swal({
                                title: "Correo enviado",
                                text: "Este correo a sido enviado a " + Correo,
                                icon: "success",
                            });
                            refreshTable('table', url + '/Lugars')
                            $('#oficioModal').modal('hide');
                        })
                            .catch(error => {
                                swal({
                                    title: 'Error de Correos a quien va Dirigido',
                                    text: 'Verificar la separación de coma (,) entre correos, verifique que el Correo esté correcto',
                                    icon: `error`,
                                    buttons: false,

                                })
                            });
                    }


                }
            }

        }
        break;
}