import { useState } from 'react';
import Card from './components/Card/Card.jsx';
import Button from './components/Button/Button.jsx';
import Badge from './components/Badge/Badge.jsx';
import Input from './components/Input/Input.jsx';
import Alert from './components/Alert/Alert.jsx';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [tentativa, setTentativa] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const nomeValido = nome.trim().length >= 2;
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  function salvar(event) {
    event.preventDefault();
    setTentativa(true);
    if (!nomeValido || !emailValido) {
      setFeedback({ variant: 'error', titulo: 'Confira os campos', texto: 'Preencha o nome e um e-mail válido.' });
      return;
    }
    setFeedback({ variant: 'success', titulo: 'Cadastro validado', texto: `Tudo certo, ${nome.trim()}! Esta é apenas uma demonstração local.` });
  }

  function limpar() {
    setNome('');
    setEmail('');
    setTentativa(false);
    setFeedback({ variant: 'warning', titulo: 'Formulário limpo', texto: 'Os dados digitados foram removidos.' });
  }

  function editar(setter, value) {
    setter(value);
    setFeedback(null);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
          <span className="font-bold tracking-tight">Design<span className="text-brand-600">System</span></span>
          <Badge>Semana 09</Badge>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">React + Tailwind CSS</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Biblioteca de componentes</h1>
          <p className="mt-3 leading-relaxed text-slate-600">Uma coleção de elementos reutilizáveis, com estilos consistentes e variantes controladas por props.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Card titulo="Button" descricao="Ações com diferentes níveis de destaque.">
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setFeedback({variant: 'success', titulo: 'Ação primária', texto: 'O botão principal foi acionado.'})}>Primário</Button>
              <Button variant="secondary" onClick={() => setFeedback({variant: 'warning', titulo: 'Ação secundária', texto: 'O botão secundário foi acionado.'})}>Secundário</Button>
              <Button variant="danger" onClick={() => setFeedback({variant: 'error', titulo: 'Ação de perigo', texto: 'Exemplo de uma ação destrutiva, sem excluir dados.'})}>Perigo</Button>
              <Button disabled>Desabilitado</Button>
            </div>
          </Card>
          <Card titulo="Badge" descricao="Identificação visual de estados e categorias.">
            <div className="flex flex-wrap gap-2">
              <Badge>Neutro</Badge><Badge variant="success">Ativo</Badge><Badge variant="warning">Pendente</Badge><Badge variant="error">Inativo</Badge>
            </div>
          </Card>
          <Card titulo="Input" descricao="Campos reutilizáveis com validação de dados.">
            <form noValidate onSubmit={salvar} className="space-y-4">
              <Input label="Nome" placeholder="Seu nome" value={nome} onChange={e => editar(setNome, e.target.value)} autoComplete="name" required variant={tentativa ? (nomeValido ? 'success' : 'error') : 'default'} message={tentativa && !nomeValido ? 'Informe ao menos dois caracteres.' : undefined} />
              <Input label="E-mail" type="email" placeholder="voce@exemplo.com" value={email} onChange={e => editar(setEmail, e.target.value)} autoComplete="email" required variant={tentativa ? (emailValido ? 'success' : 'error') : 'default'} message={tentativa && !emailValido ? 'Informe um e-mail válido.' : undefined} />
              <div className="flex flex-wrap gap-2"><Button type="submit">Validar cadastro</Button><Button variant="secondary" onClick={limpar}>Limpar</Button></div>
            </form>
          </Card>
          <Card titulo="Alert" descricao="Mensagens de retorno em três variantes.">
            <div className="space-y-3">
              <Alert variant="success" titulo="Sucesso">Operação concluída com sucesso.</Alert>
              <Alert variant="error" titulo="Erro">Não foi possível concluir a operação.</Alert>
              <Alert variant="warning" titulo="Atenção">Verifique as informações antes de continuar.</Alert>
            </div>
          </Card>
          <div className="md:col-span-2">
            <Card variant="featured" titulo="Card e feedback interativo" descricao="O Card da Semana 06 foi refatorado com Tailwind e agora aceita conteúdo e variantes.">
              {feedback ? <Alert {...feedback}>{feedback.texto}</Alert> : <p className="text-sm text-slate-600">Interaja com os botões ou com o formulário para visualizar o retorno aqui.</p>}
            </Card>
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-5 text-center text-sm text-slate-500">Desenvolvimento de Interfaces Dinâmicas e Reativas — Rafael Tajra</footer>
    </div>
  );
}
