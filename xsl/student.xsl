<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:template match="/">

    
    
    <html>
        <head></head>
            <body>
                
                <table border="1">
                    <div class="data-table">
                    <tr>
                        <th>Student Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Education</th>
                        <th>Enroll</th>
                    </tr>
                    <tbody>
                        
       
                        <xsl:for-each select="university/teacher/student">
                            <tr>
                            <td><xsl:value-of select="@id"/></td>
                            <td><xsl:value-of select="name"/></td>
                            <td><xsl:value-of select="age"/></td>
                            <td><xsl:value-of select="education"/></td>
                            <td><xsl:value-of select="enroll"/></td>
                            </tr>
                        </xsl:for-each>

                    </tbody>
                    </div>
                </table>
            </body>
    </html>
    </xsl:template>
</xsl:stylesheet>