function arrayRemove(arr, value) {
    return arr.filter(function (ele) {
        return ele != value;
    });
}

function openTr() {
    var Type = document.getElementById("Type").value
    if (Type == "S") {
        if (+document.getElementById("Amount").value > +document.getElementById("Stock").value) {
            swal({
                title: "Cantidad mayor al Stock",
                text: "La cantidad no debe superar el stock",
                icon: "warning",
            });
            document.getElementById("tbody").innerHTML = ""
            Product = []
            Amount = []
            $(".inputsSelect").prop("checked", false);
            $("#modalAmount").modal('hide');
        }
        else {
            add()
        }
    }
    if (Type == "") {
        swal({
            title: "Debe seleccionar un Tipo",
            text: "Seleccione un tipo Entrada o Salida para continuar",
            icon: "warning",
        });
        document.getElementById("tbody").innerHTML = ""
        Product = []
        Amount = []
    }
    if (Type == "E") {
        add()
    }

}

function add() {
    axios.get(`${url}/MYProduct/GetById/${ProductID}`, {
        responseType: 'json'
    })
        .then(function (res) {
            Product.push(ProductID)
            Amount.push(document.getElementById('Amount').value)
            var table = ""
            table += "<tr id=\"" + res.data.id + "\"><td>" + res.data.code + "</td><td>" + res.data.description +
                "</td><td>" + document.getElementById('Amount').value + "</td></tr>"
            document.getElementById("tbody").innerHTML = document.getElementById("tbody").innerHTML + table
            document.getElementById('Total').innerHTML = Product.length
            document.getElementById('Amount').value = ""
            $("#modalAmount").modal('hide');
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

function saveAmount() {
    openTr()
}

function select(data) {
    $("#modalProduct").modal();
    var select = document.getElementById("Type").value;
    if (select == "E") {
        $('#tableProduct').empty();
        $('#tableProduct').DataTable().destroy();
        Get()
    }
    if (select == "S") {
        $('#tableProduct').empty();
        $('#tableProduct').DataTable().destroy();
        Get()
    }

}

document.getElementById('Type').addEventListener("change", function (event) {
    var select = document.getElementById("Type").value;
    if (select == "E") {
        document.getElementById("ConduceHidden").hidden = false
        document.getElementById("DateAlmacenHidden").hidden = false
        document.getElementById("DepartamentHidden").hidden = true
    }
    else {
        document.getElementById("ConduceHidden").hidden = true
        document.getElementById("DateAlmacenHidden").hidden = true
        document.getElementById("DepartamentHidden").hidden = false
    }
});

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

function generatePDF(Code, Date) {
    var photo = uniquePhoto(document.getElementById("photo"))
    var Departament = $("#DepartamentID option:selected").text()
    var doc = new jsPDF("p", "mm", "a4");
    doc.setFont("Timonth-Roman");
    doc.setFontType('bold')
    doc.setFontSize(10);
    doc.addImage(photo, 'PNG', 80, 10, 50, 40);
    doc.text(135, 60, "FACTURA NO. _______");
    doc.text(15, 60, 'FECHA: ')
    doc.text(15, 70, 'DEPARTAMENTO: ')

    doc.setFontType('normal')
    doc.text(160, 60, `${Code}`);
    doc.text(30, 60, `${Date}`)
    doc.text(48, 70, `${Departament}`)

    doc.setLineWidth(2);
    doc.autoTable({
        html: '#tabledata',
        startY: 80,
        theme: 'grid',

        tableLineColor: [189, 195, 199],
        styles: {
            fontSize: 11,
            font: "Times-Roman",
            margin: { horizontal: 10 },
            minCellHeight: 5,
        },
        headStyles: {
            fillColor: [255, 255, 255],
            textColor: [0, 0, 0],
        },
        footStyles: {
            fillColor: [255, 255, 255],
            textColor: [0, 0, 0],
        },
        tableLineColor: [168, 167, 166],
        tableLineWidth: 0.1,
    })

    doc.setFontType('bold')
    let finalx = doc.lastAutoTable.finalY + 20; // The y position on the page
    doc.text(15, finalx, "DESPACHADO POR: _________________")
    doc.text(135, finalx, "RECIBIDO POR: _________________")
    window.open(doc.output('bloburl'))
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

document.getElementById('No_conduce').addEventListener("keyup", function (event) {
    if (event.keyCode === 13) {
        event.preventDefault();
        $("#DateAlmacen").focus();
    }
});

document.getElementById('Amount').addEventListener("keyup", function (event) {
    var Amou = document.getElementById('Amount').value
    document.getElementById('Amount').value = Amou.replace('-', '')
    if (event.keyCode === 13) {
        event.preventDefault();
        saveAmount()
    }
});



function Lista(Id, get) {
    var select = document.getElementById(Id);
    axios.get(`${url}/${get}/GetAllDepartament`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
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



