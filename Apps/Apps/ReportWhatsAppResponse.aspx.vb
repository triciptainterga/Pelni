Imports System
Imports System.Data
Imports System.Data.SqlClient
Imports DevExpress
Imports MySql.Data.MySqlClient
Public Class ReportWhatsAppResponse
    Inherits System.Web.UI.Page
    Dim comm, com, sqlcom, sqlcomTo As SqlCommand
    Dim sqlcon As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim con As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim sqlConnect As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim sql As String = String.Empty
    Dim sqldr, read, sqlDtr As SqlDataReader

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        'If Not IsPostBack Then
        '    Dim Start As String = Format(dt_strdate.Value, "yyyy-MM-dd")
        '    Dim EndDate As String = Format(dt_endate.Value, "yyyy-MM-dd")

        '    GetData(Start, EndDate)

        'End If
    End Sub

    Private Sub btn_Submit_Click(sender As Object, e As EventArgs) Handles btn_Submit.Click

        Dim Start As String = Format(dt_strdate.Value, "yyyy-MM-dd")
        Dim EndDate As String = Format(dt_endate.Value, "yyyy-MM-dd")

        GetData(Start, EndDate)
        'Dim Param As String = Request.QueryString("type")
        'Dim queryInsert As String = "EXEC UIDESK_MULTICHAT_RESPONSETIME 'admin','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
        'com = New SqlCommand(queryInsert, con)
        'Try
        '    con.Open()
        '    com.ExecuteNonQuery()
        '    con.Close()
        'Catch ex As Exception
        '    Response.Write(DirectCast(ex.Message() & "_exec Call_XtraRepot_CallHistory EXEC UIDESK_MULTICHAT_RESPONSETIME 'admin','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'", String))
        'End Try
        'ASPxGridView1.DataBind()
    End Sub
    Private Sub ASPxGridView1_Init(sender As Object, e As EventArgs) Handles ASPxGridView1.Init
        Dim Start As String = Format(dt_strdate.Value, "yyyy-MM-dd")
        Dim EndDate As String = Format(dt_endate.Value, "yyyy-MM-dd")

        GetData(Start, EndDate)
        'Dim Param As String = Request.QueryString("type")
        'TempBaseTrx.SelectCommand = "EXEC UIDESK_MULTICHAT_HISTORY '" & Param & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
        '  TempBaseTrx.SelectCommand = "EXEC SP_t_UIDESK_MULTICHAT_RESPONSETIME 'admin','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
    End Sub
    Private Sub ASPxGridView1_Load(sender As Object, e As EventArgs) Handles ASPxGridView1.Load
        'Dim Param As String = Request.QueryString("type")
        'TempBaseTrx.SelectCommand = "EXEC UIDESK_MULTICHAT_HISTORY '" & Param & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
        'TempBaseTrx.SelectCommand = "EXEC SP_t_UIDESK_MULTICHAT_RESPONSETIME 'admin','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
        Dim Start As String = Format(dt_strdate.Value, "yyyy-MM-dd")
        Dim EndDate As String = Format(dt_endate.Value, "yyyy-MM-dd")

        GetData(Start, EndDate)
    End Sub
    Private Sub btn_Export_Click(sender As Object, e As EventArgs) Handles btn_Export.Click
        Dim casses As String = ddList.SelectedValue
        Select Case casses
            Case "xlsx"
                ASPxGridViewExporter1.WriteXlsxToResponse("ReportMultiChat_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "xls"
                ASPxGridViewExporter1.WriteXlsToResponse("ReportMultiChat_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "rtf"
                ASPxGridViewExporter1.Landscape = True
                ASPxGridViewExporter1.LeftMargin = 35
                ASPxGridViewExporter1.RightMargin = 30
                'ASPxGridViewExporter1.ExportedRowType = DevExpress.Web.ASPxGridView.Export.GridViewExportedRowType.All
                ASPxGridViewExporter1.MaxColumnWidth = 108
                ASPxGridViewExporter1.WriteRtfToResponse("ReportMultiChat_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "pdf"
                ASPxGridViewExporter1.Landscape = True
                ASPxGridViewExporter1.LeftMargin = 35
                ASPxGridViewExporter1.RightMargin = 30
                'ASPxGridViewExporter1.ExportedRowType = DevExpress.Web.ASPxGridView.Export.GridViewExportedRowType.All
                ASPxGridViewExporter1.MaxColumnWidth = 108
                ASPxGridViewExporter1.WritePdfToResponse("ReportMultiChat_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "csv"
                ASPxGridViewExporter1.WriteCsvToResponse("ReportMultiChat_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
        End Select
    End Sub

    Public Function GetData(ByVal Start As String, ByVal endDate As String) As DataTable
        ' Retrieve connection string from Web.config
        Dim connectionString As String = ConfigurationManager.ConnectionStrings("MyMariaDbConnectionString").ConnectionString

        Dim dataTable As New DataTable()
        Using connection As New MySqlConnection(connectionString)

            Try
                connection.Open()
                Dim query As String = "SELECT 
                                        a.*, 
                                        1 AS has_migrate, 
                                        b.name AS CustName, 
                                        c.name AS AgentName, 
                                        a.distributed_at AS DistributedDate,
                                        CASE
                                            WHEN TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) >= 0 THEN
                                                CONCAT(
                                                    LPAD(FLOOR(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) / 3600), 2, '0'), ':',
                                                    LPAD(FLOOR((TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) % 3600) / 60), 2, '0'), ':',
                                                    LPAD(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) % 60, 2, '0')
                                                )
                                            ELSE
                                                CONCAT(
                                                    '-', LPAD(FLOOR(ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) / 3600), 2, '0'), ':',
                                                    LPAD(FLOOR((ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) % 3600) / 60), 2, '0'), ':',
                                                    LPAD(ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) % 60, 2, '0')
                                                )
                                        END AS WaktuReply,
                                        a.ended_at AS DateEnd,
                                        SEC_TO_TIME(a.duration) AS WaktuChat,
                                        DATE_FORMAT(a.created_at, '%Y-%m-%d %H:%i:%s') AS Whatsapp_DateConvert,
                                        DATE_FORMAT(a.distributed_at, '%Y-%m-%d %H:%i:%s') AS DistributedDateConvert,
                                        DATE_FORMAT(a.started_at, '%Y-%m-%d %H:%i:%s') AS DateReplyConvert,
                                        DATE_FORMAT(a.ended_at, '%Y-%m-%d %H:%i:%s') AS DateEndConvert,
                                       CONCAT(
																    LPAD(FLOOR(TIMESTAMPDIFF(SECOND, a.started_at, a.ended_at) / 3600), 2, '0'), ':',
																    LPAD(FLOOR((TIMESTAMPDIFF(SECOND,a.started_at, a.ended_at) % 3600) / 60), 2, '0'), ':',
																    LPAD(TIMESTAMPDIFF(SECOND, a.started_at, a.ended_at) % 60, 2, '0')
																) AS DurationTime
                                        
                                    FROM 
                                        multichat.chat_headers_history a 
                                        LEFT JOIN multichat.channel_users b ON a.channel_user_id = b.id 
                                        LEFT JOIN users c ON c.id = a.handle_by
                                    WHERE 
                                        a.company_id = 31

                                    UNION

                                    SELECT 
                                        a.*, 
                                        b.name AS CustName, 
                                        c.name AS AgentName, 
                                        a.distributed_at AS DistributedDate,
                                        CASE
                                            WHEN TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) >= 0 THEN
                                                CONCAT(
                                                    LPAD(FLOOR(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) / 3600), 2, '0'), ':',
                                                    LPAD(FLOOR((TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) % 3600) / 60), 2, '0'), ':',
                                                    LPAD(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at) % 60, 2, '0')
                                                )
                                            ELSE
                                                CONCAT(
                                                    '-', LPAD(FLOOR(ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) / 3600), 2, '0'), ':',
                                                    LPAD(FLOOR((ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) % 3600) / 60), 2, '0'), ':',
                                                    LPAD(ABS(TIMESTAMPDIFF(SECOND, a.distributed_at, a.started_at)) % 60, 2, '0')
                                                )
                                        END AS WaktuReply,
                                        a.ended_at AS DateEnd,
                                        SEC_TO_TIME(a.duration) AS WaktuChat,
                                          DATE_FORMAT(a.created_at, '%Y-%m-%d %H:%i:%s') AS Whatsapp_DateConvert,
                                        DATE_FORMAT(a.distributed_at, '%Y-%m-%d %H:%i:%s') AS DistributedDateConvert,
                                        DATE_FORMAT(a.started_at, '%Y-%m-%d %H:%i:%s') AS DateReplyConvert,
                                        DATE_FORMAT(a.ended_at, '%Y-%m-%d %H:%i:%s') AS DateEndConvert,
                                         CONCAT(
													    LPAD(FLOOR(TIMESTAMPDIFF(SECOND, a.started_at, a.ended_at) / 3600), 2, '0'), ':',
													    LPAD(FLOOR((TIMESTAMPDIFF(SECOND,a.started_at, a.ended_at) % 3600) / 60), 2, '0'), ':',
													    LPAD(TIMESTAMPDIFF(SECOND, a.started_at, a.ended_at) % 60, 2, '0')
													) AS DurationTime
                                        
                                    FROM 
                                        multichat.chat_headers a 
                                        LEFT JOIN multichat.channel_users b ON a.channel_user_id = b.id 
                                        LEFT JOIN users c ON c.id = a.handle_by
                                    WHERE 
                                        a.company_id = 31 and a.created_at BETWEEN @StartDate AND @EndDate"

                ' Dim query As String = "select name as agentName,name as CustName,'test' as status from channel_users"


                Dim command As New MySqlCommand(query, connection)
                command.Parameters.AddWithValue("@StartDate", Start)
                command.Parameters.AddWithValue("@EndDate", endDate)
                Dim adapter As New MySqlDataAdapter(command)

                ' Fill the DataTable with data
                adapter.Fill(dataTable)

                ASPxGridView1.DataSource = dataTable
                ASPxGridView1.DataBind()
                '  connection.Close()

                ' Execute the query and read data
                'Using reader As MySqlDataReader = command.ExecuteReader()
                '    While reader.Read()
                '        ' Process data here
                '        Dim data As String = reader("CustName").ToString()
                '    End While
                'End Using
            Catch ex As MySqlException
                ' Handle exception
                Console.WriteLine("Error: " & ex.Message)
            End Try



        End Using

        Return dataTable

    End Function


End Class
