import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { fetchPage, readFields, vunoraLocale } from "../../../../lib/vunora";
import { getLocale, getTranslations } from "next-intl/server";

const ExportCompliance = async () => {
  const { data: cmsPage } = await fetchPage("download", vunoraLocale(await getLocale()));
  const f = readFields(cmsPage);
  const t = await getTranslations("download");

  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold font-display tracking-tight sm:text-xl">
        {f.export_compliance_export_compliance_title_1 ?? t("exportCompliance.title")}
      </h2>
      <p className="mt-2 text-sm">{f.export_compliance_export_compliance_text1_1 ?? t("exportCompliance.text1")}</p>
      <p className="mt-1 text-sm">{f.export_compliance_export_compliance_text2_1 ?? t("exportCompliance.text2")}</p>
      <p className="mt-1 text-sm">{f.export_compliance_export_compliance_narrative_1 ?? t("exportCompliance.narrative")}</p>
      <Table className="mt-12">
        <TableBody>
          <TableRow>
            <TableCell className="font-bold">
              {f.export_compliance_export_compliance_product_title_1 ?? t("exportCompliance.product_title")}
            </TableCell>
            <TableCell>{f.export_compliance_export_compliance_product_text_1 ?? t("exportCompliance.product_text")}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold">
              {f.export_compliance_export_compliance_eccn_title_1 ?? t("exportCompliance.eccn_title")}
            </TableCell>
            <TableCell>{f.export_compliance_export_compliance_eccn_text_1 ?? t("exportCompliance.eccn_text")}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold">
              {f.export_compliance_export_compliance_exception_title_1 ?? t("exportCompliance.exception_title")}
            </TableCell>
            <TableCell>{f.export_compliance_export_compliance_exception_text_1 ?? t("exportCompliance.exception_text")}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold">
              {f.export_compliance_export_compliance_ccats_title_1 ?? t("exportCompliance.ccats_title")}
            </TableCell>
            <TableCell>{f.export_compliance_export_compliance_ccats_text_1 ?? t("exportCompliance.ccats_text")}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold">
              {f.export_compliance_export_compliance_ern_title_1 ?? t("exportCompliance.ern_title")}
            </TableCell>
            <TableCell>{f.export_compliance_export_compliance_ern_text_1 ?? t("exportCompliance.ern_text")}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default ExportCompliance;
