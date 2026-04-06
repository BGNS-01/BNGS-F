function arrayRemove(arr, value) {
    return arr.filter(function (ele) {
        return ele != value;
    });
}

function openTr() {
    axios.get(`${url}/Employed/GetId/${EmployedID}`, {
        responseType: 'json'
    })
        .then(function (res) {
            var Data = res.data
            axios.get(`${url}/CostLunch/GetCost/${document.getElementById('Category').value}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    Employed.push(EmployedID)
                    CategoryID.push($("#Category option:selected").text())
                    CostLunchA.push(document.getElementById('Category').value)
                    var table = ""
                    table += `<tr class="${res.data.id}" id="${Data.id}"> <td class="deleteClass" id="delete${EmployedID}"><div style="text-align: center"><button data-toggle="tooltip" title="Detalles" data-placement="top" id="delete" class="btn btn-danger" onclick="deleteViatic('register',  ${EmployedID})" >x</button></div>` +
                        "</td><td>" + Data.identityCard +
                        "</td><td>" + Data.name +
                        "</td><td>" + Data.position +
                        "</td><td>" + res.data.position +
                        "</td><td class=\"breakfast" + res.data.id + "\" id=\"breakfast" + Data.id + "\" >" + res.data.breakfast +
                        "</td><td class=\"lunch" + res.data.id + "\" id=\"lunch" + Data.id + "\" >" + res.data.lunch +
                        "</td><td class=\"dinner" + res.data.id + "\" id=\"dinner" + Data.id + "\" >" + res.data.dinner +
                        "</td><td class=\"lodging" + res.data.id + "\" id=\"lodging" + Data.id + "\" >" + res.data.lodging +
                        "</td><td class=\"total" + res.data.id + "\" id=\"total" + Data.id + "\" >" + res.data.total + "</td></tr>"
                    document.getElementById('Category').value = ""
                    $('#Category').selectpicker('refresh');
                    document.getElementById("tbody").innerHTML = document.getElementById("tbody").innerHTML + table
                    $("#modalCategory").modal('hide');
                    FinalizationDate()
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

function select() {
    $("#modalEmployed").modal();
}

function add() {
    $("#modalAdd").modal();
}

function ListCategory(Id, get) {
    var select = document.getElementById(Id);
    axios.get(`${url}/${get}/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].position
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = data[i].id;
                el.className = 'List'
                select.appendChild(el);
            }
            $(`#${Id}`).selectpicker('refresh');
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

function FinalizationDate() {
    var Days = document.getElementById("Days").value
    var FDate = new Date(document.getElementById("FDate").value)
    var IDate = new Date(document.getElementById("IDate").value)
    var Difference = FDate.getTime() - IDate.getTime()
    Days = Difference / (1000 * 3600 * 24)
    document.getElementById("Days").value = Days + 1
    FinalizationHour()
}

function FinalizationHour() {
    var IHour = document.getElementById("IHour").value
    var FHour = document.getElementById("FHour").value
    var Days = document.getElementById("Days").value

    axios.get(`${url}/CostLunch/CalculateHour/${IHour}/${FHour}/${Days}`, {
        responseType: 'json'
    })
        .then(function (res) {
            Calculate(res.data)
        })
}

function Calculate(data) {
    var Days = +document.getElementById("Days").value
    if (Days == 0) {
        Days = 1
    }
    for (var n = 0; n < Employed.length; n++) {
        var ID = document.getElementById(`breakfast${Employed[n]}`)
        axios.get(`${url}/CostLunch/GetC/${ID.className.replace("breakfast", "")}/${n}`, {
            responseType: 'json'
        })
            .then(function (res) {
                var Breakfast = res.data.costLunch.breakfast
                var Lunch = res.data.costLunch.lunch
                var Dinner = res.data.costLunch.dinner
                var Lodging = res.data.costLunch.lodging
                var select = document.getElementById("ProvinceID").value;
                if (select == 3 || select == 4 || select == 8 || select == 16) {
                    Breakfast = Breakfast * 0.05
                    Lunch = Lunch * 0.05
                    Dinner = Dinner * 0.05
                    Lodging = Lodging * 0.05
                    document.getElementById(`breakfast${Employed[res.data.no]}`).innerHTML = res.data.costLunch.breakfast + Breakfast
                    document.getElementById(`lunch${Employed[res.data.no]}`).innerHTML = res.data.costLunch.lunch + Lunch
                    document.getElementById(`dinner${Employed[res.data.no]}`).innerHTML = res.data.costLunch.dinner + Dinner
                    document.getElementById(`lodging${Employed[res.data.no]}`).innerHTML = res.data.costLunch.lodging + Lodging
                    document.getElementById(`total${Employed[res.data.no]}`).innerHTML = Breakfast + Lunch + Dinner + Lodging
                    FinalCalculate(Days, Employed[res.data.no], data)
                    CalculateTotal()
                }
                else {
                    document.getElementById(`breakfast${Employed[res.data.no]}`).innerHTML = Breakfast
                    document.getElementById(`lunch${Employed[res.data.no]}`).innerHTML = Lunch
                    document.getElementById(`dinner${Employed[res.data.no]}`).innerHTML = Dinner
                    document.getElementById(`lodging${Employed[res.data.no]}`).innerHTML = Lodging
                    document.getElementById(`total${Employed[res.data.no]}`).innerHTML = Breakfast + Lunch + Dinner + Lodging
                    FinalCalculate(Days, Employed[res.data.no], data)
                    CalculateTotal()
                }


            })
    }

}

function FinalCalculate(Days, id, data) {
    if (data == "None") {
        Days = +Days - 1
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }
    if (data == "Error") {
        document.getElementById(`breakfast${id}`).innerHTML = 0
        document.getElementById(`lunch${id}`).innerHTML = 0
        document.getElementById(`dinner${id}`).innerHTML = 0
        Days = +Days - 1
        document.getElementById(`lodging${id}`).innerHTML = 0
        document.getElementById(`total${id}`).innerHTML = 0
    }
    if (data == "1,2,3") {
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }

    if (data == 3) {
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }
    if (data == "2,3") {
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML

    }
    if (data == "1,2") {
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }
    if (data == 2) {
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }
    if (data == 1) {
        document.getElementById(`breakfast${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML * Days
        Days = +Days - 1
        document.getElementById(`lunch${id}`).innerHTML = +document.getElementById(`lunch${id}`).innerHTML * Days
        document.getElementById(`dinner${id}`).innerHTML = +document.getElementById(`dinner${id}`).innerHTML * Days
        document.getElementById(`lodging${id}`).innerHTML = +document.getElementById(`lodging${id}`).innerHTML * Days
        document.getElementById(`total${id}`).innerHTML = +document.getElementById(`breakfast${id}`).innerHTML + +document.getElementById(`lunch${id}`).innerHTML + +document.getElementById(`dinner${id}`).innerHTML + +document.getElementById(`lodging${id}`).innerHTML
    }
}

function CalculateTotal() {
    var Breakfast = 0
    var Lunch = 0
    var Dinner = 0
    var Lodging = 0
    var Total = 0
    for (var i = 0; i < Employed.length; i++) {
        Breakfast += +(document.getElementById(`breakfast${Employed[i]}`).innerHTML)
        Lunch += +(document.getElementById(`lunch${Employed[i]}`).innerHTML)
        Dinner += +(document.getElementById(`dinner${Employed[i]}`).innerHTML)
        Lodging += +(document.getElementById(`lodging${Employed[i]}`).innerHTML)
        Total += +(document.getElementById(`total${Employed[i]}`).innerHTML)
    }
    document.getElementById(`TotalBreakfast`).innerHTML = formatter(Breakfast)
    document.getElementById(`TotalLunch`).innerHTML = formatter(Lunch)
    document.getElementById(`TotalDinner`).innerHTML = formatter(Dinner)
    document.getElementById(`TotalLodging`).innerHTML = formatter(Lodging)
    document.getElementById(`Total`).innerHTML = formatter(Total)
}

function editionDate(date) {
    var elem = date.split('-')
    dia = elem[2]
    mes = elem[1]
    year = elem[0]
    return `${dia}-${mes}-${year}`
}

function formatter(num) {
    num = +num
    num = num.toFixed(2)
    num = Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(num)
    return num
}

function generatePDF(Code, DateCreation) {

    for (var i = 0; i < Employed.length; i++) {
        document.getElementById(`breakfast${Employed[i]}`).innerHTML = formatter(document.getElementById(`breakfast${Employed[i]}`).innerHTML)
        document.getElementById(`lunch${Employed[i]}`).innerHTML = formatter(document.getElementById(`lunch${Employed[i]}`).innerHTML)
        document.getElementById(`dinner${Employed[i]}`).innerHTML = formatter(document.getElementById(`dinner${Employed[i]}`).innerHTML)
        document.getElementById(`lodging${Employed[i]}`).innerHTML = formatter(document.getElementById(`lodging${Employed[i]}`).innerHTML)
        document.getElementById(`total${Employed[i]}`).innerHTML = formatter(document.getElementById(`total${Employed[i]}`).innerHTML)
    }
    //Inicio Generar PDF
    var IDate = editionDate(document.getElementById("IDate").value)
    var FDate = editionDate(document.getElementById("FDate").value)
    var IHour = onTimeChange(document.getElementById("IHour").value)
    var FHour = onTimeChange(document.getElementById("FHour").value)

    document.getElementById('actionDelete').hidden = true
    var divsToHide = document.getElementsByClassName("deleteClass"); //divsToHide is an array
    for (var i = 0; i < divsToHide.length; i++) {
        divsToHide[i].style.visibility = "hidden"; // or
        divsToHide[i].style.display = "none"; // depending on what you're doing
    }
    var doc = new jsPDF('l', 'pt', 'letter');
    doc.setFont("Timonth-Roman");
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
    doc.setFontSize(13);
    doc.setFontType('bold')
    doc.text(250, 50, 'DIRECCIÓN GENERAL DE BIENES NACIONALES')
    doc.setFontSize(10);
    doc.text(305, 70, `VIATICO VIAJE A LA PROVINCIA: ${$("#ProvinceID option:selected").text()}`)
    doc.text(100, 90, `No. ${Code}`)
    doc.text(620, 90, `Fecha: ${DateCreation}`)
    doc.setFontType('normal')
    doc.text(315, 90, `DEL DÍA: ${IDate} AL DÍA: ${FDate}`)
    doc.text(300, 110, `HORA DE SALIDA: ${IHour}, DE REGRESO: ${FHour}`)
    doc.setLineWidth(2);
    doc.autoTable({
        html: '#tabledata',
        startY: 140,
        theme: 'grid',
        styles: {
            fontSize: 10,
            font: "Times-Roman",
            margin: { horizontal: 10 },
            minCellHeight: 5,
        }
    })

    let finalY = doc.lastAutoTable.finalY + 20; // The y position on the page
    doc.autoTable({
        html: '#tableTotal',
        startY: finalY,
        theme: 'grid',
        styles: {
            fontSize: 10,
            font: "Times-Roman",
            margin: { horizontal: 10 },
            minCellHeight: 5,
            fontStyle: 'bold',
            halign: 'center',
        }
    })
    let finalx = doc.lastAutoTable.finalY + 40; // The y position on the page
    doc.text(45, finalx, "PREPARADO POR: _________________")
    doc.text(555, finalx, "REVISADO POR: _________________")

    doc.addPage()


    doc.autoTable({
        theme: 'grid',
        styles: {
            fontSize: 10,
            font: "Times-Roman",
            margin: { horizontal: 10 },
            fontStyle: 'bold',
            minCellHeight: 5,
        },
        headStyles: {
            fontSize: 13,
            font: "Times-Roman",
            halign: 'center',
        }, columnStyles: {
            0: {
                cellWidth: 130,
            },
            1: {
                halign: 'center'
            },
            2: {
                halign: 'center'
            },
            3: {
                halign: 'center'
            },
            4: {
                halign: 'center'
            },
            5: {
                halign: 'center'
            }
        },
        head: [['Puesto', 'Desayuno', 'Almuerzo', 'Cena', 'Habitación', 'Total']],
        body: [
            [Cost[0].position, formatter(Cost[0].breakfast), formatter(Cost[0].lunch), formatter(Cost[0].dinner), formatter(Cost[0].lodging), formatter(Cost[0].total)],
            [Cost[1].position, formatter(Cost[1].breakfast), formatter(Cost[1].lunch), formatter(Cost[1].dinner), formatter(Cost[1].lodging), formatter(Cost[1].total)],
            [Cost[2].position, formatter(Cost[2].breakfast), formatter(Cost[2].lunch), formatter(Cost[2].dinner), formatter(Cost[2].lodging), formatter(Cost[2].total)],
            [Cost[3].position, formatter(Cost[3].breakfast), formatter(Cost[3].lunch), formatter(Cost[3].dinner), formatter(Cost[3].lodging), formatter(Cost[3].total)],
            [Cost[4].position, formatter(Cost[4].breakfast), formatter(Cost[4].lunch), formatter(Cost[4].dinner), formatter(Cost[4].lodging), formatter(Cost[4].total)],
            [Cost[5].position, formatter(Cost[5].breakfast), formatter(Cost[5].lunch), formatter(Cost[5].dinner), formatter(Cost[5].lodging), formatter(Cost[5].total)],
            [Cost[6].position, formatter(Cost[6].breakfast), formatter(Cost[6].lunch), formatter(Cost[6].dinner), formatter(Cost[6].lodging), formatter(Cost[6].total)],
            [Cost[7].position, formatter(Cost[7].breakfast), formatter(Cost[7].lunch), formatter(Cost[7].dinner), formatter(Cost[7].lodging), formatter(Cost[7].total)],
            [Cost[8].position, formatter(Cost[8].breakfast), formatter(Cost[8].lunch), formatter(Cost[8].dinner), formatter(Cost[8].lodging), formatter(Cost[8].total)],
            [Cost[9].position, formatter(Cost[9].breakfast), formatter(Cost[9].lunch), formatter(Cost[9].dinner), formatter(Cost[9].lodging), formatter(Cost[9].total)],
            [Cost[10].position, formatter(Cost[10].breakfast), formatter(Cost[10].lunch), formatter(Cost[10].dinner), formatter(Cost[10].lodging), formatter(Cost[10].total)],
            // ...
        ],
    })
    window.open(doc.output('bloburl'))
    var file = doc.output();

    for (var i = 0; i < Employed.length; i++) {
        document.getElementById(`breakfast${Employed[i]}`).innerHTML = document.getElementById(`breakfast${Employed[i]}`).innerHTML.replace(",", "")
        document.getElementById(`lunch${Employed[i]}`).innerHTML = document.getElementById(`lunch${Employed[i]}`).innerHTML.replace(",", "")
        document.getElementById(`dinner${Employed[i]}`).innerHTML = document.getElementById(`dinner${Employed[i]}`).innerHTML.replace(",", "")
        document.getElementById(`lodging${Employed[i]}`).innerHTML = document.getElementById(`lodging${Employed[i]}`).innerHTML.replace(",", "")
        document.getElementById(`total${Employed[i]}`).innerHTML = document.getElementById(`total${Employed[i]}`).innerHTML.replace(",", "")
    }
    return btoa(file);
}

function costLunch() {
    axios.get(`${url}/CostLunch/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            Cost = res.data
        })

}

function onTimeChange(date) {
    var timeSplit = date.split(':'),
        hours,
        minutes,
        meridian;
    hours = timeSplit[0];
    minutes = timeSplit[1];
    if (hours > 12) {
        meridian = 'PM';
        hours -= 12;
    } else if (hours < 12) {
        meridian = 'AM';
        if (hours == 0) {
            hours = 12;
        }
    } else {
        meridian = 'PM';
    }
    return hours + ':' + minutes + ' ' + meridian
}

function saveEmployed() {
    var Name = document.getElementById("NameEmployed").value
    var IdentityCard = document.getElementById("IdentityEmployed").value

    waiting()
    if (Name == "" || IdentityCard == "")
        swal({
            title: "Campo Vacío",
            text: "Debe rellenar los Campos Vacíos para continuar",
            icon: "warning",
        });
    else
        axios.get(`${url}/Employed/CreateIdentityCard/${IdentityCard}`, {
        })
            .then(function (res) {
                debugger
                if (res.status == 200) {
                    swal({
                        title: "Esta Cédula se encuentra en el Sistema",
                        text: "Favor Confirmar los datos",
                        icon: "error",
                    });
                }
            }).catch(function (error) {
                axios.post(`${url}/Employed/Post`, {
                    Photo: "",
                    TypeEmployed: "",
                    TypePaysheet: "",
                    Name: Name,
                    IdentityCard: IdentityCard,
                    DateOfBirth: "",
                    City: "",
                    Address: "",
                    Telephone: "",
                    Phone: "",
                    Email: "",
                    CivilStatus: "",
                    Children: "",
                    Position: "SEGURIDAD",
                    ActualPosition: "",
                    OtherInstitutions: "",
                    TimeStatus: "",
                    Salary: "",
                    AdmissionDate: "",
                    Departament: "SEGURIDAD",
                    AFP: "",
                    ARS: "",
                    BloodType: "",
                    MedicalCondition: "",
                    Observations: "",
                    DepartureDate: "",
                    State: "Activo",
                    AdmissionDate2: "",
                    DepartureDate2: "",
                    Category: "",
                    Group: ""
                }).then(function (response) {

                    $('#table').empty();
                    $('#table').DataTable().destroy();
                    swal({
                        title: "Empleado de Seguridad Agregado",
                        icon: "success",
                        buttons: false,
                        timer: 2000
                    });
                    $("#modalAdd").modal('hide');
                    GetAll()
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

function deleteViatic(type, id) {
    swal({
        title: `Seguro que desea eliminar este Empleado`,
        icon: `warning`,
        buttons: {
            cancel: "Cancelar",
            Ok: true

        },
    })
        .then((value) => {
            switch (value) {
                case "Ok":
                    if (type == "update") {
                        axios.delete(`${url}/Viatic/DeleteViatic/${id}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                TableData(Code)
                                swal({
                                    title: "Empleado Eliminado de este Viatico",
                                    text: 'Recuerda darle al boton de GUARDAR',
                                    icon: "success",
                                    buttons: false,
                                    timer: 3000
                                });
                            })
                    } else {
                        const Position = Employed.indexOf(element => element == id)
                        Employed = arrayRemove(Employed, id)
                        CategoryID.splice(Position, 1)
                        CostLunchA.splice(Position, 1)
                        document.getElementById(id).remove(0)
                        FinalizationDate()
                        swal({
                            title: "Empleado Eliminado de este Viatico",
                            text: 'Recuerda darle al boton de GUARDAR',
                            icon: "success",
                            buttons: false,
                            timer: 3000
                        });
                    }
                    break;
                default:
                    break;
            }

        });
}

