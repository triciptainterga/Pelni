Imports System
Imports System.Data
Imports System.Data.SqlClient
Imports DevExpress.Web
Imports Microsoft.SqlServer
Public Class ReportCommenAndMore
    Inherits System.Web.UI.Page
    Dim comm, com, sqlcom, sqlcomTo As SqlCommand
    Dim sqlcon As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim con As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim sqlConnect As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    Dim sql As String = String.Empty
    Dim sqldr, read, sqlDtr As SqlDataReader
    Dim execute As New ClsConn

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As System.EventArgs) Handles Me.Load



        ' If (Not IsPostBack) Then
        ' ASPxGridView1.DataBind()
        ' If ASPxGridView1.VisibleRowCount > 0 Then
        ' ASPxGridView1.DetailRows.ExpandRow(0)
        ' End If

        ' End If

        'TempBaseTrx.SelectCommand = "SELECT * FROM Out_TrxDashboardDuration"
    End Sub

    'Protected Sub MasterGrid_CustomCallback(ByVal sender As Object, ByVal e As DevExpress.Web.ASPxGridView.ASPxGridViewCustomCallbackEventArgs)
    '    Dim orderId As Integer = Convert.ToInt32(e.Parameters)
    '    Dim detailData As DataTable = GetDetailData(orderId)
    '    DetailGrid.DataSource = detailData
    '    DetailGrid.DataBind()
    'End Sub

    'Protected Sub ASPxGridView1_CustomCallback(ByVal sender As Object, ByVal e As ASPxGridViewCustomCallbackEventArgs)
    '    Dim grid As ASPxGridView = CType(sender, ASPxGridView)
    '    Dim masterRowKey As Object = e.Parameters
    '    Dim detailData As DataTable = GetDetailDataSource(Session("post_id"))
    '    grid.DataSource = detailData
    '    grid.DataBind()
    'End Sub

    ' Protected Sub ASPxGridView1_CustomCallback(ByVal sender As Object, ByVal e As ASPxGridViewCustomCallbackEventArgs)
    ' Dim grid As ASPxGridView = CType(sender, ASPxGridView)

    ' ' Determine which row is expanded
    ' Dim postId As String = e.Parameters

    ' ' Bind the detail grid based on the postId
    ' Dim detailGrid As ASPxGridView = CType(grid.FindDetailRowTemplateControl(grid.FocusedRowIndex, "detailGrid"), ASPxGridView)

    ' If detailGrid IsNot Nothing Then
    ' ' Here you need to fetch data based on the postId
    ' ' For example, using a data access layer to fetch details
    ' Dim dt As DataTable = GetDetailDataSource(postId)

    ' detailGrid.DataSource = dt
    ' detailGrid.DataBind()
    ' End If
    ' End Sub
    'Protected Sub detailGrid_DataSelect(ByVal sender As Object, ByVal e As EventArgs)
    '    Session("post_id") = (TryCast(sender, ASPxGridView)).GetMasterRowKeyValue()



    'End Sub


    ' Private Function GetDetailDataSource(ByVal postId As String) As DataTable
    ' Dim dt As New DataTable()

    ' Dim queryInsert As String = "ReportCommentAndMore"

    ' Using con As New SqlConnection(ConfigurationManager.ConnectionStrings("DefaultConnection").ConnectionString)
    ' Using com As New SqlCommand(queryInsert, con)
    ' com.CommandType = CommandType.StoredProcedure

    ' ' Tambahkan parameter ke prosedur
    ' com.Parameters.AddWithValue("@UserName", postId)
    ' com.Parameters.AddWithValue("@StartDate", Format(dt_strdate.Value, "yyyy-MM-dd"))
    ' com.Parameters.AddWithValue("@EndDate", Format(dt_endate.Value, "yyyy-MM-dd"))

    ' Try
    ' con.Open()

    ' ' Mengisi DataTable dari SqlDataReader
    ' Using da As New SqlDataAdapter(com)
    ' da.Fill(dt)
    ' End Using

    ' Catch ex As Exception
    ' ' Menangani kesalahan dan menampilkan pesan kesalahan
    ' Response.Write("Error: " & ex.Message)
    ' Finally
    ' ' Pastikan koneksi ditutup
    ' If con.State = ConnectionState.Open Then
    ' con.Close()
    ' End If
    ' End Try
    ' End Using
    ' End Using

    ' Return dt
    ' End Function




    Private Sub btn_Submit_Click(sender As Object, e As EventArgs) Handles btn_Submit.Click
        Dim queryInsert As String = "exec [ReportCommentAndMoreNew] '" & Session("UserName") & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
        com = New SqlCommand(queryInsert, con)
        Try
            con.Open()
            com.ExecuteNonQuery()
            com.CommandTimeout = 360
            con.Close()

        Catch ex As Exception
            Response.Write(DirectCast(ex.Message() & "_exec [ReportCommentAndMoreNew] '" & Session("UserName") & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'", String))
        End Try
        ASPxGridView1.DataBind()
    End Sub
    'Private Sub detailGrid_Init(sender As Object, e As EventArgs) Handles ASPxGridView1.Init

    '    Dim grid As ASPxGridView = CType(sender, ASPxGridView)

    '    ' Determine which row is expanded
    '    Dim postId As String = "123"

    '    ' Bind the detail grid based on the postId
    '    ' Dim detailGrid As ASPxGridView = CType(grid.FindDetailRowTemplateControl(grid.FocusedRowIndex, "detailGrid"), ASPxGridView)

    '    'If detailGrid IsNot Nothing Then
    '    '    ' Here you need to fetch data based on the postId
    '    '    ' For example, using a data access layer to fetch details
    '    '    ' Dim dt As DataTable = GetDetailDataSource(postId)

    '    '    detailGrid.DataSource = dt
    '    '    detailGrid.DataBind()
    '    'End If
    '    'TempBaseTrx.SelectCommand = "select CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, ANSWER), 0), 108) as StartCallIVR,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, HANGUP), 0), 108) as StartCallHANGUP,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, ANSWER, HANGUP), 0), 108) as StartIVRENDHANGUP,* from temp_PBX_ReportDaily where Username='" & Session("UserName") & "'"
    '    'TempBaseTrx.SelectCommand = "select ROW_NUMBER() OVER(ORDER BY TicketNumber DESC) AS NoUrut,*,10000 as Amount,dbo.udf_StripHTML(Alamat) as AlamatNonHtml,dbo.udf_StripHTML([Description]) as DescriptionNonHtml,ClosedByNew=(select [NAME] from msuser where msuser.USERNAME=NewClosedBy),
    '    'CreatedByNew=(select [NAME] from msuser where msuser.USERNAME=CreatedBy) from [4_Report_base_trx] where Username='" & Session("UserName") & "'"
    '    TempBaseTrx.SelectCommand = "exec ReportCommentAndMore '" & Session("UserName") & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
    'End Sub

    Private Sub ASPxGridView1_Init(sender As Object, e As EventArgs) Handles ASPxGridView1.Init
        'TempBaseTrx.SelectCommand = "select CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, ANSWER), 0), 108) as StartCallIVR,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, HANGUP), 0), 108) as StartCallHANGUP,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, ANSWER, HANGUP), 0), 108) as StartIVRENDHANGUP,* from temp_PBX_ReportDaily where Username='" & Session("UserName") & "'"
        'TempBaseTrx.SelectCommand = "select ROW_NUMBER() OVER(ORDER BY TicketNumber DESC) AS NoUrut,*,10000 as Amount,dbo.udf_StripHTML(Alamat) as AlamatNonHtml,dbo.udf_StripHTML([Description]) as DescriptionNonHtml,ClosedByNew=(select [NAME] from msuser where msuser.USERNAME=NewClosedBy),
        'CreatedByNew=(select [NAME] from msuser where msuser.USERNAME=CreatedBy) from [4_Report_base_trx] where Username='" & Session("UserName") & "'"
        TempBaseTrx.SelectCommand = "exec ReportCommentAndMoreNew '" & Session("UserName") & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
    End Sub

    Private Sub ASPxGridView1_Load(sender As Object, e As EventArgs) Handles ASPxGridView1.Load
        'TempBaseTrx.SelectCommand = "select CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, ANSWER), 0), 108) as StartCallIVR,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, CHAN_START, HANGUP), 0), 108) as StartCallHANGUP,CONVERT(VARCHAR(8), DATEADD(SECOND, DATEDIFF(SECOND, ANSWER, HANGUP), 0), 108) as StartIVRENDHANGUP,* from temp_PBX_ReportDaily where Username='" & Session("UserName") & "'"
        'TempBaseTrx.SelectCommand = "select ROW_NUMBER() OVER(ORDER BY TicketNumber DESC) AS NoUrut,*,10000 as Amount,dbo.udf_StripHTML(Alamat) as AlamatNonHtml,dbo.udf_StripHTML([Description]) as DescriptionNonHtml,ClosedByNew=(select [NAME] from msuser where msuser.USERNAME=NewClosedBy),
        'CreatedByNew=(select [NAME] from msuser where msuser.USERNAME=CreatedBy) from [4_Report_base_trx] where Username='" & Session("UserName") & "'"
        TempBaseTrx.SelectCommand = "exec ReportCommentAndMoreNew '" & Session("UserName") & "','" & Format(dt_strdate.Value, "yyyy-MM-dd") & "','" & Format(dt_endate.Value, "yyyy-MM-dd") & "'"
    End Sub
    Private Sub btn_Export_Click(sender As Object, e As EventArgs) Handles btn_Export.Click
        Dim casses As String = ddList.SelectedValue
        Select Case casses
            Case "xlsx"
                ASPxGridViewExporter1.WriteXlsxToResponse("ReportCommentAndMore_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "xls"
                ASPxGridViewExporter1.WriteXlsToResponse("ReportCommentAndMore_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "rtf"
                ASPxGridViewExporter1.Landscape = True
                ASPxGridViewExporter1.LeftMargin = 35
                ASPxGridViewExporter1.RightMargin = 30
                'ASPxGridViewExporter1.ExportedRowType = DevExpress.Web.ASPxGridView.Export.GridViewExportedRowType.All
                ASPxGridViewExporter1.MaxColumnWidth = 108
                ASPxGridViewExporter1.WriteRtfToResponse("ReportCommentAndMore_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "pdf"
                ASPxGridViewExporter1.Landscape = True
                ASPxGridViewExporter1.LeftMargin = 35
                ASPxGridViewExporter1.RightMargin = 30
                'ASPxGridViewExporter1.ExportedRowType = DevExpress.Web.ASPxGridView.Export.GridViewExportedRowType.All
                ASPxGridViewExporter1.MaxColumnWidth = 108
                ASPxGridViewExporter1.WritePdfToResponse("ReportCommentAndMore_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
            Case "csv"
                ASPxGridViewExporter1.WriteCsvToResponse("ReportCommentAndMore_" & DateTime.Now.ToString("yyyyMMddhhmmss"))
        End Select
    End Sub

End Class