Imports System.Data.SqlClient
Imports System.IO
Imports ClosedXML.Excel

Public Class UploadSmsBlast
    Inherits System.Web.UI.Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As System.EventArgs) Handles Me.Load

    End Sub


    'Protected Sub btnUpload_Click(sender As Object, e As EventArgs)
    '    If FileUpload.HasFile Then
    '        Dim filePath As String = Server.MapPath("~/Uploads/") & FileUpload.FileName

    '        ' Dim path = ath.Combine(Server.MapPath("~/Uploads/"), filePath)
    '        FileUpload.SaveAs(filePath)


    '        Dim data As New List(Of SmsBlast)()
    '        Using wb As New XLWorkbook(filePath)
    '            Dim ws = wb.Worksheet(1)
    '            Dim lastRow = ws.LastRowUsed().RowNumber()

    '            For row = 1 To lastRow

    '                Try
    '                    If Not String.IsNullOrEmpty(ws.Cell(row, 1).Value.ToString().Trim()) Then
    '                        Dim product As New SmsBlast()

    '                        ' Baca nilai dari setiap kolom
    '                        product.NoTlpn = ws.Cell(row, 1).Value.ToString()
    '                        product.Message = ws.Cell(row, 2).Value.ToString()
    '                        product.campaintName = ws.Cell(row, 3).Value.ToString()

    '                        ' Tambahkan objek SmsBlast ke dalam list data
    '                        data.Add(product)
    '                    End If
    '                Catch ex As Exception
    '                    ' Handle error jika terjadi kesalahan saat membaca nilai dari Excel
    '                    Console.WriteLine($"Error reading data at row {row}: {ex.Message}")
    '                    ' Lanjut ke baris berikutnya atau lakukan tindakan penanganan kesalahan yang sesuai
    '                End Try
    '            Next
    '        End Using

    '        InsertSmsBlastsIntoDatabase(data)






    '    End If
    'End Sub

    Public Function InsertSmsBlastsIntoDatabase(data As List(Of SmsBlast)) As Boolean
        Dim success As Boolean = False

        Try
            Using connection As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
                connection.Open()
                'Select Case TOP(200) id, phonenumber, message, flag, status, createdate, updatedate, id_upload
                ' From UIDESK_SMS_BLAST
                Dim sqlInsert As String = "INSERT INTO UIDESK_SMS_BLAST (phonenumber, message,flag,createDate,updatedate,id_upload,campaintName) VALUES (@phonenumber,@message,@flag,@createDate,@updatedate,@id_upload,@campaintName)"

                Using command As New SqlCommand(sqlInsert, connection)
                    command.Parameters.Add("@phonenumber", SqlDbType.NVarChar, 50)
                    command.Parameters.Add("@message", SqlDbType.NVarChar, 1000)
                    command.Parameters.Add("@flag", SqlDbType.BigInt, 50)
                    'command.Parameters.Add("@status", SqlDbType.BigInt, 50)
                    command.Parameters.Add("@createDate", SqlDbType.DateTime, 50)
                    command.Parameters.Add("@updatedate", SqlDbType.DateTime, 50)
                    command.Parameters.Add("@id_upload", SqlDbType.VarChar, 50)
                    command.Parameters.Add("@campaintName", SqlDbType.VarChar, 50)

                    For Each smsBlast As SmsBlast In data
                        command.Parameters("@phonenumber").Value = smsBlast.NoTlpn
                        command.Parameters("@message").Value = smsBlast.Message
                        command.Parameters("@flag").Value = 0
                        'command.Parameters("@status").Value = "NULL"
                        command.Parameters("@createDate").Value = DateTime.Now()
                        command.Parameters("@updatedate").Value = DateTime.Now()
                        command.Parameters("@id_upload").Value = "Sms" + DateTime.Now.ToString("ddMMyyyyHHmmss")
                        command.Parameters("@campaintName").Value = smsBlast.campaintName

                        command.ExecuteNonQuery()
                    Next

                    success = True
                End Using
            End Using
        Catch ex As Exception
            ' Handle exception as per your application's error handling strategy
            Console.WriteLine("Error inserting data: " & ex.Message)
            success = False
        End Try

        Return success
    End Function

    Public Class SmsBlast


        Public Property NoTlpn As String
        Public Property Message As String

        Public Property Status As Int32
        Public Property campaintName As String
    End Class

    Private Sub ReleaseComObject(ByVal obj As Object)
        Try
            System.Runtime.InteropServices.Marshal.ReleaseComObject(obj)
            obj = Nothing
        Catch ex As Exception
            obj = Nothing
        Finally
            GC.Collect()
        End Try
    End Sub

End Class