$(document).ready(function () {
    loadEmployee();

});
function loadEmployee() {

    $.ajax({
        url: "/Employee/GetEmployee",
        type: "GET",
        dataType: "json",
        success: function (result) {
            /*alert("data inserted");*/
            var html = '';
            $.each(result, function (key, item) {
                html += '<tr>';
                html += '<td>' + item.id + '</td>';
                html += '<td>' + item.userName + '</td>';
                html += '<td>' + item.email + '</td>';
                html += '<td>' + item.password + '</td>';
                html += '<td><a href="#" onclick="Edit(' + item.id + ')">Edit</a> | <a href="#" onclick="Delete(' + item.id + ')">Delete</a></td>';
                html += '</tr>';
            });
            $('#tableData').html(html);
        },
        error: function () {
            alert("hi");
        }
    });
}
$("#addemp").click(function () {
    $("#employeeForm").modal('show');
});

function Add() {

    var empObj = {
        UserName: $('#name2').val(),
        Email: $('#email2').val(),
        Password: $('#password2').val()
    };
    $.ajax({
        data: empObj,
        type: "POST",
        url: "/Employee/AddEmployee",
        dataType: "json",
        success: function (result) {
            loadEmployee();
            $('#employeeForm').modal('hide');
        },
        error: function () {
            alert("no");
        }
    });
}
$("#close2").click(function () {
    $("#employeeForm").modal('hide');
});


function Delete(Id) {
    var response = confirm("Are you sure you want to delete the record ?")
    if (response) {
        $.ajax({
            url: "/Employee/DeleteEmployee/" + Id,
            success: function () {
                alert("Data deleted");
                loadEmployee();
            },
            error: function () {
                alert("data not deleted")
            }
        });
    }
}

function Edit(Id) {
    $.ajax({
        url: "/Employee/EditEmployee/" + Id,
        type: "Get",
        dataType: "json",
        success: function (response) {

            $('#editForm').modal('show');
            $('#id3').val(response.id);
            $('#name3').val(response.userName);
            $('#email3').val(response.email);
            $('#password3').val(response.password);

        },
        error: function (errormessage) {
            alert("not updated");
        }
    });
}

function Update() {
    debugger
    var empObj = {
        Id: $('#id3').val(),
        UserName: $('#name3').val(),
        Email: $('#email3').val(),
        Password: $('#password3').val()
    };
    $.ajax({
        url: "/Employee/UpdateEmployee",
        data: empObj,
        type: "POST",
        dataType: "json",
        success: function (result) {
            $('editForm').modal('hide');
            alert("updated");
            loadEmployee();
        },
        error: function (errormessage) {
            alert("not updated");
        }
    });
}

$("#close3").click(function () {
    $("#editForm").modal('hide');
});