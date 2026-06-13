import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkVirtualrouterApi implements ICredentialType {
        name = 'N8nDevAzureNetworkVirtualrouterApi';

        displayName = 'Azure Network Virtualrouter API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkVirtualrouter/azure-network-virtualrouter.png', dark: 'file:../nodes/AzureNetworkVirtualrouter/azure-network-virtualrouter.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Virtualrouter API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
