import { test, expect } from '@playwright/test';

const MEU_RM = 'COLOQUE AQUI SEU RM'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui


  await page.getByLabel("Número de Matrícula").fill("251400");

  await page.getByLabel("Nome completo").fill("Lucas Soler Chanhi");

  await page.getByLabel("URL do Repositório").fill(
    "https://github.com/Lschanhi/Prova-final-DS"
  );

  await page.getByRole("button", { name: "Iniciar Prova" }).click();
  //Resposta 1

  await page.getByText('Os testes devem ser simples e legíveis — evite complexidade desnecessária').click();

  await page.getByRole("button", { name: 'Próxima' }).click();

  //Resposta 2
  
  await page.getByText('Don\'t Repeat Yourself — evite').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 3
  
  await page.getByText('Para manter o teste rápido e').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 4
  
  await page.getByText('Um conjunto de casos de teste').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 5
   
  await page.getByText('Uma tupla com o valor atual').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 6
  
  await page.getByText('Executa uma função de').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 7
  
  await page.getByText('Porque são os mais caros de').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 8
  
  await page.getByText('Os serviços podem ser').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 9
  
  await page.getByText('Uma função que valida os').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 10
  
  await page.getByText('Teste de integração').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 11
  
  await page.getByText('Testes unitários').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 12
 
  await page.getByText('Executar um efeito colateral').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 13
  
  await page.getByText('Incluir na lista de dependê').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 14
  
  await page.getByText('Testa um único trecho de ló').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 15
   
  await page.getByText('A porcentagem do código de').click();

  await page.getByRole("button", { name: 'Próxima' }).click();
    //Resposta 16
  
  await page.getByText('Quantas vezes a função foi').click();



  // Confirmar envio
  //await page.getByRole("button", { name: 'Enviar' }).click();  

  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
  
});
