// One place mapping each skill name to an icon and a colour.
// Colours are brand colours, lightened where needed so they read well on the dark background.
import { SiMysql, SiPython, SiPandas, SiNumpy, SiGit, SiGithub, SiJupyter, SiSqlalchemy } from 'react-icons/si'
import { PiMicrosoftExcelLogoFill } from 'react-icons/pi'
import { RiBarChartBoxFill } from 'react-icons/ri'
import { TbSql, TbMathFunction, TbFilterCog, TbDatabaseSearch, TbTableColumn, TbReportAnalytics } from 'react-icons/tb'
import { MdPivotTableChart, MdQueryStats, MdCleaningServices, MdDashboard, MdOutlineFunctions } from 'react-icons/md'
import { FaChartPie, FaChartLine, FaPuzzlePiece, FaCheckCircle } from 'react-icons/fa'

const excel = { icon: PiMicrosoftExcelLogoFill, color: '#33C481' }

export const skillIcons = {
  MySQL: { icon: SiMysql, color: '#4CA3DD' },
  SQL: { icon: TbSql, color: '#38BDF8' },
  'Microsoft Excel': excel,
  'Advanced Excel': excel,
  'Power BI': { icon: RiBarChartBoxFill, color: '#F2C811' },
  Python: { icon: SiPython, color: '#5A9FD4' },
  Pandas: { icon: SiPandas, color: '#E70488' },
  NumPy: { icon: SiNumpy, color: '#4DABCF' },
  DAX: { icon: TbMathFunction, color: '#FBBF24' },
  'Power Query': { icon: TbFilterCog, color: '#A78BFA' },
  Git: { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub, color: '#E5E7EB' },
  'Jupyter Notebook': { icon: SiJupyter, color: '#F37626' },
  SQLAlchemy: { icon: SiSqlalchemy, color: '#E57373' },
  'Excel Dashboard': { icon: MdDashboard, color: '#33C481' },
  PivotTables: { icon: MdPivotTableChart, color: '#33C481' },
  'Data Visualization': { icon: FaChartPie, color: '#F472B6' },
  'Joins, Subqueries & CTEs': { icon: TbDatabaseSearch, color: '#38BDF8' },
  Aggregations: { icon: MdOutlineFunctions, color: '#2DD4BF' },
  'Window Functions': { icon: TbTableColumn, color: '#60A5FA' },
  'KPI Reporting': { icon: TbReportAnalytics, color: '#34D399' },
  'Exploratory Data Analysis': { icon: MdQueryStats, color: '#A78BFA' },
  'Data Cleaning & Validation': { icon: MdCleaningServices, color: '#2DD4BF' },
  'Trend Analysis': { icon: FaChartLine, color: '#38BDF8' },
  'Business Reporting': { icon: MdDashboard, color: '#FB923C' },
  'Problem Solving': { icon: FaPuzzlePiece, color: '#FACC15' },
}

export const getSkillIcon = (name) => skillIcons[name] || { icon: FaCheckCircle, color: '#38BDF8' }
