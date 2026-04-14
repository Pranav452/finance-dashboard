USE [manilal]
GO

-- ============================================================
-- Filter options SP  — called once on page load
-- Returns 5 lightweight result sets for sidebar dropdowns
-- ============================================================
IF OBJECT_ID('[dbo].[USP_DASHBOARD_FILTER_OPTIONS]', 'P') IS NOT NULL
    DROP PROCEDURE [dbo].[USP_DASHBOARD_FILTER_OPTIONS]
GO

CREATE PROCEDURE [dbo].[USP_DASHBOARD_FILTER_OPTIONS]
AS
BEGIN
    SET NOCOUNT ON;

    -- 1. Distinct years (newest first)
    SELECT DISTINCT
        YEAR_VAL = LEFT(DOCDATE_YYYYMMDD, 4)
    FROM TBL_SHIPMENT_SUMMARY_JOB
    WHERE DOCDATE_YYYYMMDD IS NOT NULL
      AND LEN(DOCDATE_YYYYMMDD) = 8
    ORDER BY YEAR_VAL DESC;

    -- 2. Distinct branches / city codes
    SELECT DISTINCT CITYCODE
    FROM TBL_SHIPMENT_SUMMARY_JOB
    WHERE CITYCODE IS NOT NULL AND CITYCODE <> ''
    ORDER BY CITYCODE;

    -- 3. Distinct transport modes
    SELECT DISTINCT MODE
    FROM TBL_SHIPMENT_SUMMARY_JOB
    WHERE MODE IS NOT NULL AND MODE <> ''
    ORDER BY MODE;

    -- 4. Top 50 clients by total revenue
    SELECT TOP 50 CLIENTNAME
    FROM TBL_SHIPMENT_SUMMARY_JOB
    WHERE CLIENTNAME IS NOT NULL AND CLIENTNAME <> ''
    GROUP BY CLIENTNAME
    ORDER BY SUM(ISNULL(TOT_RECO, 0)) DESC;

    -- 5. Distinct ship types
    SELECT DISTINCT SHIPTYPE
    FROM TBL_SHIPMENT_SUMMARY_JOB
    WHERE SHIPTYPE IS NOT NULL AND SHIPTYPE <> ''
    ORDER BY SHIPTYPE;

END
GO
