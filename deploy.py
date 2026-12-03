import sys,base64,json,subprocess,time
from pathlib import Path
sys.path.insert(0,'/home/hatch/workspace/custom-connectors/custom.github/bin')
from github_api import call
root=Path(__file__).parent;repo='/repos/Alcyone-9/agc-mahjong';message=sys.argv[1]
st,ref=call('GET',repo+'/git/ref/heads/main');head=ref['object']['sha']
st,commit=call('GET',repo+f'/git/commits/{head}');base=commit['tree']['sha'];tree=[]
for p in root.rglob('*'):
 if p.is_file() and '.live-check' not in str(p) and '__pycache__' not in str(p) and not p.name.startswith('media-generation'):
  st,blob=call('POST',repo+'/git/blobs',{'content':base64.b64encode(p.read_bytes()).decode(),'encoding':'base64'})
  tree.append({'path':str(p.relative_to(root)),'mode':'100644','type':'blob','sha':blob['sha']})
st,newtree=call('POST',repo+'/git/trees',{'base_tree':base,'tree':tree})
st,newcommit=call('POST',repo+'/git/commits',{'message':message,'tree':newtree['sha'],'parents':[head]})
call('PATCH',repo+'/git/refs/heads/main',{'sha':newcommit['sha']});print('commit',newcommit['sha'])
helper='/home/hatch/workspace/custom-connectors/custom.cloudflare-api/bin/cf_api.py';path='/client/v4/accounts/f683ba4f28ad0ee3549bce2529ed8506/pages/projects/agc-mahjong/deployments'
for i in range(40):
 r=subprocess.run(['python3',helper,'get',path],text=True,capture_output=True,timeout=60);x=json.loads(r.stdout)['result'][0]
 if x['deployment_trigger']['metadata'].get('commit_hash')==newcommit['sha'] and x['latest_stage'].get('status') in ('success','failure'):
  print('deploy',x['short_id'],x['latest_stage']['status']);break
 time.sleep(5)
