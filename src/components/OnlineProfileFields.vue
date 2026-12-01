<template>
    <DynamicList
        :title="getLocalizedString('onlineProfiles')"
        :items="onlineProfiles"
        :default-item="defaultProfile"
        :onUpdate="updateOnlineProfiles"
        :getKey="getKey"
        :direction="'column'"
        :id="'onlineProfiles'"
    >
        <template #item-fields="{ item, index, updateField, removeItem }">
            <fieldset :id="`online-profile-fieldset-${index}`">
                <details name="online-profile-curtain" :open="index === 0">
                    <summary>
                        <header>
                            <legend>{{ item.name || getLocalizedString('newOnlineProfile') }}</legend>
                        </header>
                    </summary>

                    <div class="form">
                        <FormField
                            :type="'text'"
                            :required="true"
                            :id="`online-profile-${index}`"
                            :label="getLocalizedString('onlineProfile')"
                            :placeholder="getLocalizedString('onlineProfileNamePlaceholder')"
                            :helperText="getLocalizedString('onlineProfileNameHelperText')"
                            :modelValue="item.name"
                            @valid="(value) => updateField('name', value as string)"
                        />

                        <FormField
                            :type="'url'"
                            :required="true"
                            :id="`online-profile-url-${index}`"
                            :label="getLocalizedString('languageExperience')"
                            :helperText="getLocalizedString('onlineProfileUrlHelperText')"
                            :placeholder="getLocalizedString('onlineProfileUrlPlaceholder')"
                            :modelValue="item.url"
                            @valid="(value) => updateField('url', value as string)"
                        />

                        <button @click="removeItem" type="button" class="secondary" data-action="remove">
                            {{ getLocalizedString('removeOnlineProfile') }}
                        </button>
                    </div>
                </details>
            </fieldset>
        </template>
    </DynamicList>
</template>

<script setup lang="ts">
import { getLocalizedString } from '@/utils/translation';
import DynamicList from './DynamicList.vue';
import { useResumeStore } from '@/stores/resume';
import FormField from './FormField.vue';

const store = useResumeStore();
const onlineProfiles = store.onlineProfiles;

function defaultProfile(): OnlineProfile {
    return {
        name: '',
        url: '',
    };
}

function getKey(item: OnlineProfile, index: number): string {
    return `online-profile-${item.name}-${index}`;
}

function updateOnlineProfiles(newOnlineProfiles: OnlineProfile[]): void {
    store.setOnlineProfiles(newOnlineProfiles);
}
</script>
